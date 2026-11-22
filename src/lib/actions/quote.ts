"use server";

import { randomBytes } from "node:crypto";
import { company } from "@/content/company";
import { db } from "@/lib/db";
import { divisionName, getDivision } from "@/content/divisions";
import { quoteSchema, type QuoteResult } from "@/lib/quote-schema";
import { rateLimit } from "@/lib/rate-limit";

const escape = (s: string) =>
  s.replace(
    /[&<>"']/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!,
  );

/**
 * Handles a quote request.
 * Validates, saves it to the admin inbox (Enquiry table) and emails the team via Resend.
 */
export async function submitQuote(input: unknown): Promise<QuoteResult> {
  const parsed = quoteSchema.safeParse(input);
  if (!parsed.success)
    return { ok: false, error: "Please check the highlighted fields and try again." };
  const data = parsed.data;

  // Bots fill the hidden field: pretend success so they don't retry.
  if (data.website) return { ok: true, reference: "MC-Q-000000" };

  // At most 5 requests per visitor every 10 minutes.
  if (!(await rateLimit("quote", 5, 10 * 60 * 1000))) {
    return {
      ok: false,
      error: `You've sent several requests in a short time. Please wait a few minutes, or call us on ${company.phones[0].display}.`,
    };
  }

  const division =
    data.division && getDivision(data.division) ? divisionName(data.division) : "General enquiry";
  const reference = `MC-Q-${randomBytes(4).toString("hex").toUpperCase()}`;

  const rows: [string, string][] = [
    ["Reference", reference],
    ["Name", data.name],
    ["Company", data.company || "—"],
    ["Email", data.email],
    ["Phone", data.phone],
    ["Division", division],
  ];
  const html = `<h2>New quote request</h2><table cellpadding="6">${rows
    .map(([k, v]) => `<tr><td><strong>${k}</strong></td><td>${escape(v)}</td></tr>`)
    .join(
      "",
    )}</table><p><strong>Message</strong></p><p style="white-space:pre-line">${escape(data.message)}</p>`;

  // 1. Save to the admin inbox.
  let saved = false;
  try {
    await db.enquiry.create({
      data: {
        reference,
        name: data.name,
        company: data.company || null,
        email: data.email,
        phone: data.phone,
        division: data.division && getDivision(data.division) ? data.division : null,
        message: data.message,
      },
    });
    saved = true;
  } catch (err) {
    console.error("[quote] failed to save enquiry", err);
  }

  // 2. Email the team.
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    if (!saved)
      return {
        ok: false,
        error: `Sorry, we couldn't send your request just now. Please call us on ${company.phones[0].display}.`,
      };
    console.info(
      "[quote] RESEND_API_KEY not set — saved to admin inbox but not emailed:",
      reference,
    );
    return { ok: true, reference };
  }

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.RESEND_FROM || "Munasad Website <onboarding@resend.dev>",
        to: [process.env.NOTIFY_EMAIL || company.email],
        reply_to: data.email,
        subject: `Quote request ${reference} — ${division} — ${data.name}`,
        html,
      }),
    });
    if (!res.ok) throw new Error(`Resend responded ${res.status}: ${await res.text()}`);
  } catch (err) {
    console.error("[quote] failed to send email", err);
    // Already in the admin inbox, so the visitor's request is not lost.
    if (saved) return { ok: true, reference };
    return {
      ok: false,
      error: `Sorry, we couldn't send your request just now. Please try again, or call us on ${company.phones[0].display}.`,
    };
  }

  return { ok: true, reference };
}
