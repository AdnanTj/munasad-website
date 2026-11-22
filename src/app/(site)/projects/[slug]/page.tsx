import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { divisionName } from "@/content/divisions";
import { getProjectBySlug } from "@/lib/projects";
import { Container } from "@/components/ui/Container";
import { projectCover } from "@/components/site/ProjectCard";
import { CtaStrip } from "@/components/site/CtaStrip";

export const revalidate = 600;

export async function generateMetadata({
  params,
}: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const project = await getProjectBySlug((await params).slug);
  if (!project) return {};
  const cover = projectCover(project);
  return { title: project.title, description: project.summary, openGraph: { images: [cover.src] } };
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const project = await getProjectBySlug((await params).slug);
  if (!project) notFound();

  const cover = projectCover(project);
  const gallery = project.images.filter((img) => img.url !== cover.src);
  const details = [
    { label: "Division", value: divisionName(project.division) },
    { label: "Location", value: project.location },
    { label: "Client", value: project.client },
    {
      label: "Completed",
      value: project.completedAt
        ? new Date(project.completedAt).getFullYear().toString()
        : "Ongoing",
    },
  ].filter((d): d is { label: string; value: string } => Boolean(d.value));

  return (
    <>
      <article className="pt-8 pb-16 lg:pt-12 lg:pb-24">
        <Container>
          <Link
            href="/projects"
            className="text-muted hover:text-navy inline-flex min-h-11 items-center gap-2 text-[15px] font-medium"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden /> All projects
          </Link>
          <p className="eyebrow mt-6">{divisionName(project.division)}</p>
          <h1 className="mt-3 max-w-3xl text-[clamp(2rem,4vw,3.25rem)] leading-[1.1]">
            {project.title}
          </h1>
          <p className="text-muted mt-4 max-w-prose text-lg">{project.summary}</p>

          <div className="rounded-image bg-surface relative mt-10 aspect-[16/9] overflow-hidden">
            <Image
              src={cover.src}
              alt={cover.alt || project.title}
              fill
              preload
              sizes="(min-width: 1200px) 1136px, 100vw"
              className="object-cover"
            />
          </div>

          <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_300px] lg:gap-16">
            <div className="max-w-prose space-y-4 whitespace-pre-line">{project.description}</div>
            <dl className="card self-start p-6">
              {details.map((d) => (
                <div
                  key={d.label}
                  className="border-border border-b py-3 first:pt-0 last:border-0 last:pb-0"
                >
                  <dt className="text-muted text-sm">{d.label}</dt>
                  <dd className="text-navy font-semibold">{d.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          {gallery.length > 0 && (
            <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {gallery.map((img) => (
                <li
                  key={img.id}
                  className="rounded-card bg-surface relative aspect-[4/3] overflow-hidden"
                >
                  <Image
                    src={img.url}
                    alt={img.alt ?? project.title}
                    fill
                    sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
                    className="object-cover"
                  />
                </li>
              ))}
            </ul>
          )}
        </Container>
      </article>

      <CtaStrip title="Planning something similar?" />
    </>
  );
}
