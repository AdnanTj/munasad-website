"use client";

import { useActionState } from "react";
import { Check, Loader2 } from "lucide-react";
import { updateEnquiry, type EnquiryFormState } from "@/lib/actions/enquiries";
import { buttonClasses } from "@/components/ui/Button";
import { statusLabel } from "./StatusBadge";
import type { EnquiryStatus } from "@/generated/prisma/enums";

export function EnquiryStatusForm({
  id,
  status,
  notes,
}: {
  id: number;
  status: EnquiryStatus;
  notes: string;
}) {
  const [state, action, pending] = useActionState<EnquiryFormState, FormData>(updateEnquiry, {});
  return (
    <form action={action} className="mt-4 space-y-4">
      <input type="hidden" name="id" value={id} />
      <div>
        <label htmlFor="status" className="mb-1.5 block text-sm font-semibold">
          Status
        </label>
        <select id="status" name="status" defaultValue={status} className="field">
          {(Object.keys(statusLabel) as EnquiryStatus[]).map((s) => (
            <option key={s} value={s}>
              {statusLabel[s]}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor="notes" className="mb-1.5 block text-sm font-semibold">
          Internal notes
        </label>
        <textarea
          id="notes"
          name="notes"
          rows={5}
          defaultValue={notes}
          maxLength={5000}
          className="field py-3"
          placeholder="Called on…, sent price list…"
        />
      </div>
      <div className="flex items-center gap-3">
        <button type="submit" disabled={pending} className={buttonClasses("primary", "min-h-11")}>
          {pending && <Loader2 className="h-4 w-4 animate-spin" aria-hidden />} Save
        </button>
        {state.ok && !pending && (
          <span role="status" className="flex items-center gap-1 text-sm text-green-700">
            <Check className="h-4 w-4" aria-hidden /> Saved
          </span>
        )}
        {state.error && (
          <span role="alert" className="text-sm text-red-600">
            {state.error}
          </span>
        )}
      </div>
    </form>
  );
}
