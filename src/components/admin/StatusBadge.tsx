import type { EnquiryStatus } from "@/generated/prisma/enums";
import { cn } from "@/lib/utils";

export const statusLabel: Record<EnquiryStatus, string> = {
  NEW: "New",
  CONTACTED: "Contacted",
  CLOSED: "Closed",
};

const styles: Record<EnquiryStatus, string> = {
  NEW: "bg-gold/20 text-[#7a5a00] ring-gold/50",
  CONTACTED: "bg-blue-50 text-blue-700 ring-blue-200",
  CLOSED: "bg-slate-100 text-slate-600 ring-slate-200",
};

/** New = gold, Contacted = blue, Closed = grey. */
export function StatusBadge({ status }: { status: EnquiryStatus }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1 ring-inset",
        styles[status],
      )}
    >
      {statusLabel[status]}
    </span>
  );
}

export function PublishedBadge({ published }: { published: boolean }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1 ring-inset",
        published
          ? "bg-green-50 text-green-700 ring-green-200"
          : "bg-slate-100 text-slate-600 ring-slate-200",
      )}
    >
      {published ? "Published" : "Draft"}
    </span>
  );
}
