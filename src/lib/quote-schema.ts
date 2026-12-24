import { z } from "zod";

/** Quote / contact form — shared by the client form (instant messages) and the server action (trust boundary). */
export const quoteSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(100, "Name is too long."),
  company: z.string().trim().max(120, "Company name is too long."),
  email: z.string().trim().pipe(z.email("Please enter a valid email address.")),
  phone: z
    .string()
    .trim()
    .regex(/^\+?[\d\s()-]{7,20}$/, "Please enter a valid phone number, e.g. 0803 123 4567."),
  /** Division slug, or "" for a general enquiry. Checked against enabled divisions on the server. */
  division: z.string().max(60),
  message: z
    .string()
    .trim()
    .min(10, "Please tell us a little more (at least 10 characters).")
    .max(3000, "Message is too long (3,000 characters max)."),
  /**
   * Honeypot — real visitors never see or fill this. Deliberately NOT rejected here: the server
   * action checks it and fakes success, so bots don't retry and an autofilled field can't
   * silently block a real visitor's submit.
   */
  website: z.string().max(500).optional(),
});

export type QuoteInput = z.infer<typeof quoteSchema>;

export type QuoteResult = { ok: true; reference: string } | { ok: false; error: string };
