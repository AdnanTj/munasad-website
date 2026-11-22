import { ArrowRight } from "lucide-react";
import { aboutText, siteImages, stats } from "@/content/company";
import { divisionGroups, getDivisionsByGroup, type DivisionGroup } from "@/content/divisions";
import { getLatestProjects } from "@/lib/projects";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { PageHero } from "@/components/site/PageHero";
import { DivisionCard } from "@/components/site/DivisionCard";
import { ProjectGrid } from "@/components/site/ProjectCard";
import { ValuesList } from "@/components/site/ValuesList";
import { CtaStrip } from "@/components/site/CtaStrip";

// Re-render at most every 10 minutes so new projects appear; admin edits also call revalidatePath.
export const revalidate = 600;

export default async function HomePage() {
  const projects = await getLatestProjects(3);

  return (
    <>
      <PageHero
        size="lg"
        title={
          <>
            Quality goods. Solid infrastructure.{" "}
            <span className="text-gold-dark">One trusted partner.</span>
          </>
        }
        text="We import, distribute and export quality goods, and build the roads, buildings and solar power that move Nigeria forward."
        image={siteImages.homeHero}
        actions={
          <>
            <ButtonLink href="/contact#quote">
              Get a Quote <ArrowRight className="h-4 w-4" aria-hidden />
            </ButtonLink>
            <ButtonLink href="#divisions" variant="text">
              Explore our divisions
            </ButtonLink>
          </>
        }
      />

      {/* Intro + stats */}
      <section className="section bg-surface">
        <Container className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <SectionHeading eyebrow="About us" title="A Nigerian company built on integrity" />
            <p className="text-muted mt-5 max-w-prose">{aboutText.intro}</p>
            <ButtonLink href="/about" variant="text" className="mt-4">
              Read our story <ArrowRight className="text-gold-dark h-4 w-4" aria-hidden />
            </ButtonLink>
          </Reveal>
          <dl className="grid grid-cols-2 gap-4 self-center">
            {stats.map((s, i) => (
              <Reveal key={s.label} delay={i * 60} className="card flex flex-col-reverse p-6">
                <dt className="text-muted mt-1 text-sm">{s.label}</dt>
                <dd className="text-navy text-4xl font-bold tracking-[-0.03em]">
                  {s.value}
                  {s.suffix}
                </dd>
              </Reveal>
            ))}
          </dl>
        </Container>
      </section>

      {/* Divisions */}
      <section id="divisions" className="section scroll-mt-20">
        <Container>
          <SectionHeading
            eyebrow="What we do"
            title="Our divisions"
            intro="Seven divisions across trade, construction and energy — one standard of service."
          />
          {(Object.keys(divisionGroups) as DivisionGroup[]).map((g) => (
            <div key={g} className="mt-12">
              <h3 className="text-ink mb-5 text-lg">{divisionGroups[g].label}</h3>
              <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {getDivisionsByGroup(g).map((d, i) => (
                  <Reveal as="li" key={d.slug} delay={(i % 3) * 60}>
                    <DivisionCard division={d} />
                  </Reveal>
                ))}
              </ul>
            </div>
          ))}
        </Container>
      </section>

      {/* Why choose us */}
      <section className="section bg-surface">
        <Container>
          <SectionHeading
            eyebrow="Why choose us"
            title="The values behind every order and every project"
            className="mb-12"
          />
          <ValuesList />
        </Container>
      </section>

      {/* Latest projects */}
      <section className="section">
        <Container>
          <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading eyebrow="Our work" title="Latest projects" />
            <ButtonLink href="/projects" variant="text">
              View all projects <ArrowRight className="text-gold-dark h-4 w-4" aria-hidden />
            </ButtonLink>
          </div>
          <ProjectGrid projects={projects} />
        </Container>
      </section>

      <CtaStrip />
    </>
  );
}
