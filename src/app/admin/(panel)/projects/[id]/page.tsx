import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2, ExternalLink } from "lucide-react";
import { db } from "@/lib/db";
import { requireAdmin } from "@/lib/auth/session";
import { divisions, getEnabledDivisions } from "@/content/divisions";
import { cloudinaryConfig } from "@/lib/cloudinary";
import { deleteProject } from "@/lib/actions/projects";
import { ProjectForm } from "@/components/admin/ProjectForm";
import { ImageManager } from "@/components/admin/ImageManager";
import { ConfirmButton } from "@/components/admin/ConfirmButton";
import { PublishedBadge } from "@/components/admin/StatusBadge";

export const metadata = { title: "Edit project" };

export default async function EditProjectPage({
  params,
  searchParams,
}: PageProps<"/admin/projects/[id]">) {
  await requireAdmin();
  const id = Number((await params).id);
  if (!Number.isInteger(id) || id <= 0) notFound();
  const created = (await searchParams).created === "1";
  const p = await db.project.findUnique({
    where: { id },
    include: { images: { orderBy: [{ isCover: "desc" }, { sortOrder: "asc" }, { id: "asc" }] } },
  });
  if (!p) notFound();

  // Keep the project's current division selectable even if that division is later disabled.
  const options = getEnabledDivisions().map((d) => ({ slug: d.slug, name: d.name }));
  if (!options.some((o) => o.slug === p.division)) {
    const d = divisions.find((x) => x.slug === p.division);
    options.push({ slug: p.division, name: `${d?.name ?? p.division} (hidden)` });
  }

  return (
    <div className="max-w-5xl">
      <Link
        href="/admin/projects"
        className="text-muted hover:text-navy inline-flex min-h-10 items-center gap-2 text-sm font-medium"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden /> All projects
      </Link>
      <div className="mt-2 flex flex-wrap items-center gap-3">
        <h1 className="text-2xl">{p.title}</h1>
        <PublishedBadge published={p.published} />
        {p.published && (
          <a
            href={`/projects/${p.slug}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-navy inline-flex items-center gap-1 text-sm font-semibold hover:underline"
          >
            View on site <ExternalLink className="h-3.5 w-3.5" aria-hidden />
          </a>
        )}
      </div>

      {created && (
        <p
          role="status"
          className="rounded-button mt-4 flex items-center gap-2 bg-green-50 p-3 text-sm text-green-800"
        >
          <CheckCircle2 className="h-4 w-4" aria-hidden /> Project created. Now add some photos
          {p.published ? "" : ", then tick Published when it's ready"}.
        </p>
      )}

      <div className="mt-6 grid gap-6 xl:grid-cols-2">
        <ProjectForm
          divisions={options}
          values={{
            id: p.id,
            title: p.title,
            slug: p.slug,
            division: p.division,
            location: p.location ?? "",
            client: p.client ?? "",
            summary: p.summary,
            description: p.description,
            completedAt: p.completedAt ? p.completedAt.toISOString().slice(0, 10) : "",
            published: p.published,
          }}
        />
        <div className="space-y-6">
          <ImageManager projectId={p.id} images={p.images} enabled={Boolean(cloudinaryConfig())} />
          <form action={deleteProject}>
            <input type="hidden" name="id" value={p.id} />
            <ConfirmButton
              message={`Delete "${p.title}" and all its photos? This cannot be undone.`}
            >
              Delete project
            </ConfirmButton>
          </form>
        </div>
      </div>
    </div>
  );
}
