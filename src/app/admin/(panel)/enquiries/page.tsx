import Link from "next/link";
import { Search } from "lucide-react";
import { db } from "@/lib/db";
import { requireAdmin } from "@/lib/auth/session";
import { divisionName } from "@/content/divisions";
import { StatusBadge, statusLabel } from "@/components/admin/StatusBadge";
import { formatDate } from "@/lib/format";
import { cn } from "@/lib/utils";
import type { EnquiryStatus } from "@/generated/prisma/enums";

export const metadata = { title: "Enquiries" };

const statuses: EnquiryStatus[] = ["NEW", "CONTACTED", "CLOSED"];
const PAGE_SIZE = 25;

export default async function EnquiriesPage({ searchParams }: PageProps<"/admin/enquiries">) {
  await requireAdmin();
  const sp = await searchParams;
  const status = statuses.find((s) => s === sp.status);
  const q = typeof sp.q === "string" ? sp.q.trim().slice(0, 100) : "";
  const page = Math.max(1, Number(sp.page) || 1);

  const where = {
    ...(status ? { status } : {}),
    ...(q
      ? {
          OR: [
            { name: { contains: q } },
            { email: { contains: q } },
            { company: { contains: q } },
            { phone: { contains: q } },
            { reference: { contains: q } },
          ],
        }
      : {}),
  };
  const [rows, total, counts] = await Promise.all([
    db.enquiry.findMany({
      where,
      orderBy: { createdAt: "desc" },
      skip: (page - 1) * PAGE_SIZE,
      take: PAGE_SIZE,
    }),
    db.enquiry.count({ where }),
    db.enquiry.groupBy({ by: ["status"], _count: true }),
  ]);
  const countFor = (s: EnquiryStatus) => counts.find((c) => c.status === s)?._count ?? 0;
  const pages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const href = (p: Record<string, string | number | undefined>) => {
    const params = new URLSearchParams();
    const merged = { status, q: q || undefined, ...p };
    for (const [k, v] of Object.entries(merged))
      if (v !== undefined && v !== "") params.set(k, String(v));
    const s = params.toString();
    return `/admin/enquiries${s ? `?${s}` : ""}`;
  };

  const tabs = [
    { key: undefined, label: "All", count: counts.reduce((n, c) => n + c._count, 0) },
    ...statuses.map((s) => ({ key: s, label: statusLabel[s], count: countFor(s) })),
  ];

  return (
    <>
      <h1 className="text-2xl">Enquiries</h1>

      <div className="mt-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <nav aria-label="Filter by status" className="flex flex-wrap gap-2">
          {tabs.map((t) => (
            <Link
              key={t.label}
              href={href({ status: t.key, page: undefined })}
              aria-current={t.key === status ? "page" : undefined}
              className={cn(
                "inline-flex min-h-10 items-center gap-2 rounded-full border px-4 text-sm font-medium",
                t.key === status
                  ? "border-navy bg-navy text-white"
                  : "border-border text-ink/75 hover:border-navy/40 bg-white",
              )}
            >
              {t.label}{" "}
              <span className={t.key === status ? "text-white/70" : "text-muted"}>{t.count}</span>
            </Link>
          ))}
        </nav>
        <form className="relative w-full lg:w-72" role="search">
          {status && <input type="hidden" name="status" value={status} />}
          <Search
            className="text-muted pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2"
            aria-hidden
          />
          <label htmlFor="q" className="sr-only">
            Search enquiries
          </label>
          <input
            id="q"
            name="q"
            defaultValue={q}
            placeholder="Search name, email, phone, ref…"
            className="field min-h-10 pl-9 text-sm"
          />
        </form>
      </div>

      <div className="card mt-6 overflow-x-auto">
        {rows.length === 0 ? (
          <p className="text-muted px-5 py-12 text-center">
            {q || status ? "No enquiries match this filter." : "No enquiries yet."}
          </p>
        ) : (
          <>
            {/* Phones: stacked cards */}
            <ul className="divide-border divide-y md:hidden">
              {rows.map((e) => (
                <li key={e.id}>
                  <Link
                    href={`/admin/enquiries/${e.id}`}
                    className="active:bg-surface block px-4 py-3"
                  >
                    <span className="flex items-start justify-between gap-3">
                      <span className="text-navy font-semibold">{e.name}</span>
                      <StatusBadge status={e.status} />
                    </span>
                    <span className="text-muted mt-0.5 block text-sm">
                      {e.division ? divisionName(e.division) : "General"} ·{" "}
                      {formatDate(e.createdAt)}
                    </span>
                    <span className="text-muted block text-sm">{e.phone}</span>
                  </Link>
                </li>
              ))}
            </ul>
            <table className="hidden w-full min-w-[720px] text-left text-sm md:table">
              <thead className="border-border bg-surface text-muted border-b text-xs tracking-wide uppercase">
                <tr>
                  <th className="px-5 py-3 font-semibold">Name</th>
                  <th className="px-5 py-3 font-semibold">Division</th>
                  <th className="px-5 py-3 font-semibold">Contact</th>
                  <th className="px-5 py-3 font-semibold">Received</th>
                  <th className="px-5 py-3 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody className="divide-border divide-y">
                {rows.map((e) => (
                  <tr key={e.id} className="hover:bg-surface">
                    <td className="px-5 py-3">
                      <Link
                        href={`/admin/enquiries/${e.id}`}
                        className="text-navy font-semibold hover:underline"
                      >
                        {e.name}
                      </Link>
                      <p className="text-muted text-xs">
                        {e.reference}
                        {e.company ? ` · ${e.company}` : ""}
                      </p>
                    </td>
                    <td className="px-5 py-3">
                      {e.division ? divisionName(e.division) : "General"}
                    </td>
                    <td className="px-5 py-3">
                      <p>{e.phone}</p>
                      <p className="text-muted text-xs">{e.email}</p>
                    </td>
                    <td className="text-muted px-5 py-3 whitespace-nowrap">
                      {formatDate(e.createdAt)}
                    </td>
                    <td className="px-5 py-3">
                      <StatusBadge status={e.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </>
        )}
      </div>

      {pages > 1 && (
        <nav aria-label="Pagination" className="mt-4 flex items-center justify-between text-sm">
          <span className="text-muted">
            Page {page} of {pages}
          </span>
          <div className="flex gap-2">
            {page > 1 && (
              <Link
                href={href({ page: page - 1 })}
                className="rounded-button border-border border bg-white px-4 py-2 font-medium"
              >
                Previous
              </Link>
            )}
            {page < pages && (
              <Link
                href={href({ page: page + 1 })}
                className="rounded-button border-border border bg-white px-4 py-2 font-medium"
              >
                Next
              </Link>
            )}
          </div>
        </nav>
      )}
    </>
  );
}
