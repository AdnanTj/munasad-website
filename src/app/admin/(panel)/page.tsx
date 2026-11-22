import Link from "next/link";
import { db } from "@/lib/db";
import { requireAdmin } from "@/lib/auth/session";
import { divisionName } from "@/content/divisions";
import { StatusBadge } from "@/components/admin/StatusBadge";
import { formatDate } from "@/lib/format";

export const metadata = { title: "Dashboard" };

export default async function DashboardPage() {
  await requireAdmin();
  const [newCount, contacted, totalEnquiries, published, drafts, recent] = await Promise.all([
    db.enquiry.count({ where: { status: "NEW" } }),
    db.enquiry.count({ where: { status: "CONTACTED" } }),
    db.enquiry.count(),
    db.project.count({ where: { published: true } }),
    db.project.count({ where: { published: false } }),
    db.enquiry.findMany({ orderBy: { createdAt: "desc" }, take: 5 }),
  ]);

  const cards = [
    { label: "New enquiries", value: newCount, href: "/admin/enquiries?status=NEW" },
    { label: "Contacted", value: contacted, href: "/admin/enquiries?status=CONTACTED" },
    { label: "All enquiries", value: totalEnquiries, href: "/admin/enquiries" },
    {
      label: "Published projects",
      value: published,
      href: "/admin/projects",
      note: drafts ? `${drafts} draft${drafts > 1 ? "s" : ""}` : undefined,
    },
  ];

  return (
    <>
      <h1 className="text-2xl">Dashboard</h1>
      <ul className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map((c) => (
          <li key={c.label}>
            <Link href={c.href} className="card card-hover block p-5">
              <p className="text-muted text-sm">{c.label}</p>
              <p className="text-navy mt-1 text-3xl font-bold">{c.value}</p>
              {c.note && <p className="text-muted mt-1 text-xs">{c.note}</p>}
            </Link>
          </li>
        ))}
      </ul>

      <div className="card mt-8 overflow-hidden">
        <div className="border-border flex items-center justify-between border-b px-5 py-4">
          <h2 className="text-lg">Latest enquiries</h2>
          <Link href="/admin/enquiries" className="text-navy text-sm font-semibold hover:underline">
            View all
          </Link>
        </div>
        {recent.length === 0 ? (
          <p className="text-muted px-5 py-10 text-center">
            No enquiries yet. They appear here when someone sends the contact form.
          </p>
        ) : (
          <ul className="divide-border divide-y">
            {recent.map((e) => (
              <li key={e.id}>
                <Link
                  href={`/admin/enquiries/${e.id}`}
                  className="hover:bg-surface flex flex-wrap items-center gap-x-4 gap-y-1 px-5 py-3"
                >
                  <span className="text-navy min-w-40 font-semibold">{e.name}</span>
                  <span className="text-muted text-sm">
                    {e.division ? divisionName(e.division) : "General enquiry"}
                  </span>
                  <span className="text-muted ml-auto text-sm">{formatDate(e.createdAt)}</span>
                  <StatusBadge status={e.status} />
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  );
}
