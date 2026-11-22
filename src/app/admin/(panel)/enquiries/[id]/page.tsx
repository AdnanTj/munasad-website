import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Mail, MessageCircle, Phone } from "lucide-react";
import { db } from "@/lib/db";
import { requireAdmin } from "@/lib/auth/session";
import { divisionName } from "@/content/divisions";
import { deleteEnquiry } from "@/lib/actions/enquiries";
import { StatusBadge } from "@/components/admin/StatusBadge";
import { EnquiryStatusForm } from "@/components/admin/EnquiryStatusForm";
import { ConfirmButton } from "@/components/admin/ConfirmButton";
import { formatDateTime } from "@/lib/format";

export const metadata = { title: "Enquiry" };

/** Nigerian numbers → international digits for wa.me (0803… → 234803…). */
const waNumber = (phone: string) => {
  const d = phone.replace(/\D/g, "");
  return d.startsWith("0") ? `234${d.slice(1)}` : d;
};

export default async function EnquiryPage({ params }: PageProps<"/admin/enquiries/[id]">) {
  await requireAdmin();
  const id = Number((await params).id);
  if (!Number.isInteger(id) || id <= 0) notFound();
  const e = await db.enquiry.findUnique({ where: { id } });
  if (!e) notFound();

  const action =
    "inline-flex min-h-10 items-center gap-2 rounded-button border border-border bg-white px-4 text-sm font-semibold text-navy hover:border-navy/40";

  return (
    <>
      <Link
        href="/admin/enquiries"
        className="text-muted hover:text-navy inline-flex min-h-10 items-center gap-2 text-sm font-medium"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden /> All enquiries
      </Link>
      <div className="mt-2 flex flex-wrap items-center gap-3">
        <h1 className="text-2xl">{e.name}</h1>
        <StatusBadge status={e.status} />
      </div>
      <p className="text-muted mt-1 text-sm">
        {e.reference} · received {formatDateTime(e.createdAt)}
      </p>

      <div className="mt-6 grid gap-6 xl:grid-cols-[1fr_360px]">
        <div className="space-y-6">
          <section className="card p-6">
            <h2 className="text-lg">Request</h2>
            <dl className="mt-4 grid gap-4 text-sm sm:grid-cols-2">
              {[
                ["Division", e.division ? divisionName(e.division) : "General enquiry"],
                ["Company", e.company || "—"],
                ["Email", e.email],
                ["Phone", e.phone],
              ].map(([k, v]) => (
                <div key={k}>
                  <dt className="text-muted">{k}</dt>
                  <dd className="font-medium">{v}</dd>
                </div>
              ))}
            </dl>
            <h3 className="text-muted mt-6 text-sm font-semibold">Message</h3>
            <p className="mt-1 whitespace-pre-line">{e.message}</p>
            <div className="mt-6 flex flex-wrap gap-2">
              <a
                href={`mailto:${e.email}?subject=${encodeURIComponent(`Your quote request ${e.reference}`)}`}
                className={action}
              >
                <Mail className="h-4 w-4" aria-hidden /> Reply by email
              </a>
              <a href={`tel:${e.phone.replace(/[^\d+]/g, "")}`} className={action}>
                <Phone className="h-4 w-4" aria-hidden /> Call
              </a>
              <a
                href={`https://wa.me/${waNumber(e.phone)}`}
                target="_blank"
                rel="noopener noreferrer"
                className={action}
              >
                <MessageCircle className="h-4 w-4" aria-hidden /> WhatsApp
              </a>
            </div>
          </section>
        </div>

        <aside className="space-y-6">
          <section className="card p-6">
            <h2 className="text-lg">Status & notes</h2>
            <EnquiryStatusForm id={e.id} status={e.status} notes={e.notes ?? ""} />
          </section>
          <form action={deleteEnquiry} className="px-1">
            <input type="hidden" name="id" value={e.id} />
            <ConfirmButton message={`Delete the enquiry from ${e.name}? This cannot be undone.`}>
              Delete enquiry
            </ConfirmButton>
          </form>
        </aside>
      </div>
    </>
  );
}
