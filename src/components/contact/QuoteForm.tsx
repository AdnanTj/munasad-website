"use client";

import { useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle, CheckCircle2, Loader2 } from "lucide-react";
import { quoteSchema, type QuoteInput } from "@/lib/quote-schema";
import { submitQuote } from "@/lib/actions/quote";
import { buttonClasses } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

function Label({
  name,
  children,
  optional,
}: {
  name: keyof QuoteInput;
  children: React.ReactNode;
  optional?: boolean;
}) {
  return (
    <label htmlFor={`quote-${name}`} className="text-ink mb-1.5 block text-sm font-semibold">
      {children}
      {optional && <span className="text-muted font-normal"> (optional)</span>}
    </label>
  );
}

/** Single-step quote form with inline validation, a loading state and a friendly success message. */
export function QuoteForm({
  divisions,
  defaultDivision = "",
}: {
  divisions: { slug: string; name: string }[];
  defaultDivision?: string;
}) {
  const [pending, startTransition] = useTransition();
  const [serverError, setServerError] = useState<string | null>(null);
  const [reference, setReference] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<QuoteInput>({
    resolver: zodResolver(quoteSchema),
    mode: "onTouched",
    defaultValues: {
      name: "",
      company: "",
      email: "",
      phone: "",
      division: defaultDivision,
      message: "",
      website: "",
    },
  });

  const onSubmit = (data: QuoteInput) => {
    setServerError(null);
    startTransition(async () => {
      const res = await submitQuote(data);
      if (res.ok) {
        setReference(res.reference);
        reset();
      } else {
        setServerError(res.error);
      }
    });
  };

  if (reference) {
    return (
      <div className="card p-8 text-center sm:p-12" role="status">
        <CheckCircle2 className="text-navy mx-auto h-12 w-12" strokeWidth={1.5} aria-hidden />
        <h3 className="mt-5 text-2xl">Thank you — we&apos;ve received your request</h3>
        <p className="text-muted mx-auto mt-3 max-w-md">
          Our team will get back to you within one business day. Your reference is{" "}
          <strong className="text-navy">{reference}</strong>.
        </p>
        <button
          type="button"
          onClick={() => setReference(null)}
          className={buttonClasses("outline", "mt-8")}
        >
          Send another request
        </button>
      </div>
    );
  }

  const field = (name: keyof QuoteInput) => ({
    id: `quote-${name}`,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `quote-${name}-error` : undefined,
    className: cn("field", errors[name] && "border-red-500 focus:border-red-500"),
  });

  const error = (name: keyof QuoteInput) =>
    errors[name] ? (
      <p id={`quote-${name}-error`} className="mt-1.5 text-sm text-red-600">
        {errors[name]?.message}
      </p>
    ) : null;

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="card p-6 sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <Label name="name">Full name</Label>
          <input {...register("name")} {...field("name")} autoComplete="name" />
          {error("name")}
        </div>
        <div>
          <Label name="company" optional>
            Company
          </Label>
          <input {...register("company")} {...field("company")} autoComplete="organization" />
          {error("company")}
        </div>
        <div>
          <Label name="email">Email</Label>
          <input {...register("email")} {...field("email")} type="email" autoComplete="email" />
          {error("email")}
        </div>
        <div>
          <Label name="phone">Phone</Label>
          <input {...register("phone")} {...field("phone")} type="tel" autoComplete="tel" />
          {error("phone")}
        </div>
        <div className="sm:col-span-2">
          <Label name="division">What is this about?</Label>
          <select {...register("division")} {...field("division")} defaultValue={defaultDivision}>
            <option value="">General enquiry</option>
            {divisions.map((d) => (
              <option key={d.slug} value={d.slug}>
                {d.name}
              </option>
            ))}
          </select>
        </div>
        <div className="sm:col-span-2">
          <Label name="message">Your request</Label>
          <textarea
            {...register("message")}
            {...field("message")}
            rows={5}
            placeholder="Products or services, quantities, location and timeline…"
            className={cn(field("message").className, "py-3")}
          />
          {error("message")}
        </div>
        {/* Honeypot: hidden from people and screen readers. */}
        <div aria-hidden className="absolute -left-[9999px] h-0 overflow-hidden">
          <label htmlFor="quote-website">Website</label>
          <input {...register("website")} id="quote-website" tabIndex={-1} autoComplete="off" />
        </div>
      </div>

      {serverError && (
        <p
          role="alert"
          className="rounded-button mt-5 flex items-start gap-2 bg-red-50 p-4 text-sm text-red-700"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden /> {serverError}
        </p>
      )}

      <button
        type="submit"
        disabled={pending}
        className={buttonClasses("primary", "mt-6 w-full sm:w-auto")}
      >
        {pending ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> Sending…
          </>
        ) : (
          "Send request"
        )}
      </button>
      <p className="text-muted mt-3 text-sm">
        We reply within one business day. Your details are only used to answer your request.
      </p>
    </form>
  );
}
