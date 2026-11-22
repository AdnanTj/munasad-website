import Image from "next/image";
import Link from "next/link";
import { Plus } from "lucide-react";
import { db } from "@/lib/db";
import { requireAdmin } from "@/lib/auth/session";
import { divisionName } from "@/content/divisions";
import { PublishedBadge } from "@/components/admin/StatusBadge";
import { buttonClasses } from "@/components/ui/Button";
import { formatDate } from "@/lib/format";

export const metadata = { title: "Projects" };

export default async function AdminProjectsPage() {
  await requireAdmin();
  const projects = await db.project.findMany({
    orderBy: { updatedAt: "desc" },
    include: {
      images: { where: { isCover: true }, take: 1 },
      _count: { select: { images: true } },
    },
  });

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-2xl">Projects</h1>
        <Link href="/admin/projects/new" className={buttonClasses("primary", "min-h-11")}>
          <Plus className="h-4 w-4" aria-hidden /> New project
        </Link>
      </div>

      <div className="card mt-6 overflow-x-auto">
        {projects.length === 0 ? (
          <p className="text-muted px-5 py-12 text-center">
            No projects yet. Create one to show it on the website.
          </p>
        ) : (
          <>
            {/* Phones: stacked cards */}
            <ul className="divide-border divide-y md:hidden">
              {projects.map((p) => (
                <li key={p.id}>
                  <Link
                    href={`/admin/projects/${p.id}`}
                    className="active:bg-surface flex items-center gap-3 px-4 py-3"
                  >
                    <span className="bg-surface relative h-14 w-20 shrink-0 overflow-hidden rounded-md">
                      {p.images[0] && (
                        <Image
                          src={p.images[0].url}
                          alt=""
                          fill
                          sizes="80px"
                          className="object-cover"
                        />
                      )}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="text-navy block truncate font-semibold">{p.title}</span>
                      <span className="text-muted block text-sm">
                        {divisionName(p.division)} · {p._count.images} photo
                        {p._count.images === 1 ? "" : "s"}
                      </span>
                    </span>
                    <PublishedBadge published={p.published} />
                  </Link>
                </li>
              ))}
            </ul>
            <table className="hidden w-full min-w-[720px] text-left text-sm md:table">
              <thead className="border-border bg-surface text-muted border-b text-xs tracking-wide uppercase">
                <tr>
                  <th className="px-5 py-3 font-semibold">Project</th>
                  <th className="px-5 py-3 font-semibold">Division</th>
                  <th className="px-5 py-3 font-semibold">Photos</th>
                  <th className="px-5 py-3 font-semibold">Updated</th>
                  <th className="px-5 py-3 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody className="divide-border divide-y">
                {projects.map((p) => (
                  <tr key={p.id} className="hover:bg-surface">
                    <td className="px-5 py-3">
                      <Link href={`/admin/projects/${p.id}`} className="flex items-center gap-3">
                        <span className="bg-surface relative h-10 w-14 shrink-0 overflow-hidden rounded-md">
                          {p.images[0] && (
                            <Image
                              src={p.images[0].url}
                              alt=""
                              fill
                              sizes="56px"
                              className="object-cover"
                            />
                          )}
                        </span>
                        <span>
                          <span className="text-navy block font-semibold hover:underline">
                            {p.title}
                          </span>
                          <span className="text-muted text-xs">{p.location ?? "—"}</span>
                        </span>
                      </Link>
                    </td>
                    <td className="px-5 py-3">{divisionName(p.division)}</td>
                    <td className="px-5 py-3">{p._count.images}</td>
                    <td className="text-muted px-5 py-3 whitespace-nowrap">
                      {formatDate(p.updatedAt)}
                    </td>
                    <td className="px-5 py-3">
                      <PublishedBadge published={p.published} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </>
        )}
      </div>
    </>
  );
}
