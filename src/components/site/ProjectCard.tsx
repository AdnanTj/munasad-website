import Image from "next/image";
import Link from "next/link";
import { FolderOpen, MapPin } from "lucide-react";
import { divisions, divisionName } from "@/content/divisions";
import type { ProjectSummary } from "@/lib/projects";

/** Falls back to the division's hero image when a project has no photos yet. */
export function projectCover(project: ProjectSummary) {
  if (project.cover) return { src: project.cover.url, alt: project.cover.alt ?? project.title };
  const hero =
    divisions.find((d) => d.slug === project.division)?.heroImage ?? "/images/projects/hero.jpg";
  return { src: hero, alt: "" };
}

export function ProjectCard({ project }: { project: ProjectSummary }) {
  const cover = projectCover(project);
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="card card-hover group flex h-full flex-col overflow-hidden"
    >
      <div className="bg-surface relative aspect-[4/3]">
        <Image
          src={cover.src}
          alt={cover.alt}
          fill
          sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
          className="object-cover"
        />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="text-gold-dark text-sm font-semibold">{divisionName(project.division)}</p>
        <h3 className="group-hover:decoration-gold mt-1 text-xl group-hover:underline group-hover:decoration-2 group-hover:underline-offset-4">
          {project.title}
        </h3>
        {project.location && (
          <p className="text-muted mt-2 flex items-center gap-1.5 text-sm">
            <MapPin className="h-4 w-4" aria-hidden /> {project.location}
          </p>
        )}
        <p className="text-muted mt-3 line-clamp-3 text-[15px]">{project.summary}</p>
      </div>
    </Link>
  );
}

/** Responsive grid of project cards, with a friendly empty state. */
export function ProjectGrid({
  projects,
  emptyText = "Our project portfolio is being updated. Contact us for references on construction, solar and supply projects.",
}: {
  projects: ProjectSummary[];
  emptyText?: string;
}) {
  if (projects.length === 0) {
    return (
      <div className="rounded-card border-border flex flex-col items-center border border-dashed bg-white px-6 py-14 text-center">
        <FolderOpen className="text-navy/40 h-10 w-10" strokeWidth={1.5} aria-hidden />
        <p className="text-muted mt-4 max-w-md">{emptyText}</p>
      </div>
    );
  }
  return (
    <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {projects.map((p) => (
        <li key={p.id}>
          <ProjectCard project={p} />
        </li>
      ))}
    </ul>
  );
}
