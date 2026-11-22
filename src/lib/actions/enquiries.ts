"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { db } from "@/lib/db";
import { requireAdmin } from "@/lib/auth/session";

export type EnquiryFormState = { ok?: boolean; error?: string };

const updateSchema = z.object({
  id: z.coerce.number().int().positive(),
  status: z.enum(["NEW", "CONTACTED", "CLOSED"]),
  notes: z.string().max(5000).optional(),
});

export async function updateEnquiry(
  _prev: EnquiryFormState,
  formData: FormData,
): Promise<EnquiryFormState> {
  await requireAdmin();
  const parsed = updateSchema.safeParse({
    id: formData.get("id"),
    status: formData.get("status"),
    notes: formData.get("notes") ?? undefined,
  });
  if (!parsed.success) return { error: "Invalid data — please reload and try again." };
  const { id, status, notes } = parsed.data;
  await db.enquiry.update({ where: { id }, data: { status, notes: notes?.trim() || null } });
  revalidatePath("/admin", "layout");
  return { ok: true };
}

export async function deleteEnquiry(formData: FormData) {
  await requireAdmin();
  const id = z.coerce.number().int().positive().parse(formData.get("id"));
  await db.enquiry.delete({ where: { id } });
  revalidatePath("/admin", "layout");
  redirect("/admin/enquiries");
}
