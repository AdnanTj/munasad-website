import type { Metadata } from "next";
import Link from "next/link";
import { getDivision, getEnabledDivisions } from "@/content/divisions";
import { getPublishedProjects } from "@/lib/projects";
import { cn } from "@/lib/utils";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/site/PageHero";
import { ProjectGrid } from "@/components/site/ProjectCard";
import { CtaStrip } from "@/components/site/CtaStrip";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Selected construction, solar, mining-support and supply projects delivered by Munasad Crestpoint Limited.",
};

export default async function ProjectsPage({ searchParams }: PageProps<"/projects">) {
  const raw = (await searchParams).division;
  // Ignore unknown/disabled division values rather than showing an empty filter.
  const active = typeof raw === "string" && getDivision(raw) ? raw : undefined;
  const projects = await getPublishedProjects(active);
  const tabs = [
    { slug: undefined, name: "All" },
    ...getEnabledDivisions().map((d) => ({ slug: d.slug, name: d.name })),
  ];

  return (
    <>
      <PageHero
        breadcrumbs={[{ name: "Projects" }]}
        eyebrow="Our work"
        title="Projects"
        text="A selection of the buildings, roads, solar installations and supply contracts we have delivered."
      />

      <section className="pb-16 lg:pb-28">
        <Container>
          <nav
            aria-label="Filter projects by division"
            className="-mx-5 mb-10 overflow-x-auto px-5 sm:mx-0 sm:px-0"
          >
            <ul className="flex w-max gap-2 sm:w-auto sm:flex-wrap">
              {tabs.map((t) => {
                const isActive = t.slug === active;
                return (
                  <li key={t.name}>
                    <Link
                      href={t.slug ? `/projects?division=${t.slug}` : "/projects"}
                      scroll={false}
                      aria-current={isActive ? "page" : undefined}
                      className={cn(
                        "inline-flex min-h-11 items-center rounded-full border px-5 text-[15px] font-medium whitespace-nowrap transition-colors",
                        isActive
                          ? "border-navy bg-navy text-white"
                          : "border-border text-ink/75 hover:border-navy/40 hover:text-navy",
                      )}
                    >
                      {t.name}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <ProjectGrid
            projects={projects}
            emptyText={
              active
                ? "No projects published for this division yet. Contact us for references."
                : undefined
            }
          />
        </Container>
      </section>

      <CtaStrip />
    </>
  );
}
