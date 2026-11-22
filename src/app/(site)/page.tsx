import {
  ArrowRight,
  BadgeCheck,
  ClipboardList,
  Handshake,
  PackageCheck,
  Search,
} from "lucide-react";
import { aboutText, company, siteImages, stats } from "@/content/company";
import { divisionGroups, getDivisionsByGroup, type DivisionGroup } from "@/content/divisions";
import { getLatestProjects } from "@/lib/projects";
import { cn } from "@/lib/utils";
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

const trust = [
  `CAC registered · ${company.rcNumber}`,
  "Offices in Abuja, Kano & Kaduna",
  "Tax compliant",
];

/** Shown on the home page until the first projects are published. */
const steps = [
  {
    icon: ClipboardList,
    title: "Tell us what you need",
    text: "Products and quantities, or the project you have in mind — by form, phone or WhatsApp.",
  },
  {
    icon: Search,
    title: "We source or survey",
    text: "We find vetted suppliers for goods, or survey and design the site for construction work.",
  },
  {
    icon: PackageCheck,
    title: "We deliver or build",
    text: "Documented delivery to your door, or supervised construction with quality checks at every stage.",
  },
  {
    icon: Handshake,
    title: "We stay with you",
    text: "Scheduled re-supply, after-sales support and maintenance — a long-term partner, not a one-off.",
  },
];

export default async function HomePage() {
  const projects = await getLatestProjects(3);

  return (
    <>
      <PageHero
        size="lg"
        title={
          <>
            Quality goods. Solid infrastructure. One{" "}
            <span className="decoration-gold underline decoration-[0.12em] underline-offset-[0.18em]">
              trusted partner.
            </span>
          </>
        }
        text="We import, distribute and export quality goods, and build the roads, buildings and solar power that move Nigeria forward."
        image={siteImages.homeHero}
        actions={
          <>
            <ButtonLink href="/contact#quote">
              Get a Quote <ArrowRight className="h-4 w-4" aria-hidden />
            </ButtonLink>
            <ButtonLink href="#divisions" variant="outline">
              Explore our divisions
            </ButtonLink>
          </>
        }
        footer={
          <ul className="text-muted flex flex-col gap-2 text-sm sm:flex-row sm:flex-wrap sm:gap-x-6">
            {trust.map((t) => (
              <li key={t} className="flex items-center gap-2">
                <BadgeCheck className="text-gold-dark h-4 w-4 shrink-0" aria-hidden />
                {t}
              </li>
            ))}
          </ul>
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
              <Reveal
                key={s.label}
                delay={i * 60}
                className="card relative flex flex-col-reverse overflow-hidden p-6"
              >
                <span
                  aria-hidden
                  className="bg-gold absolute top-0 left-6 h-1 w-8 rounded-b-full"
                />
                <dt className="text-muted mt-1 text-sm leading-snug">{s.label}</dt>
                <dd className="text-navy text-4xl font-bold tracking-[-0.03em] sm:text-5xl">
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
          {(Object.keys(divisionGroups) as DivisionGroup[]).map((g) => {
            const items = getDivisionsByGroup(g);
            return (
              <div key={g} className="mt-12">
                <div className="mb-5 flex items-center gap-4">
                  <h3 className="text-ink shrink-0 text-lg">{divisionGroups[g].label}</h3>
                  <span aria-hidden className="bg-border h-px flex-1" />
                </div>
                {/* Columns match the number of cards so no card sits alone on a row. */}
                <ul
                  className={cn(
                    "grid gap-6 sm:grid-cols-2",
                    items.length % 4 === 0 ? "lg:grid-cols-4" : "lg:grid-cols-3",
                  )}
                >
                  {items.map((d, i) => (
                    <Reveal as="li" key={d.slug} delay={(i % 4) * 60}>
                      <DivisionCard division={d} />
                    </Reveal>
                  ))}
                </ul>
              </div>
            );
          })}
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

      {projects.length > 0 ? (
        /* Latest projects */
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
      ) : (
        /* How we work — until the first projects are published */
        <section className="section">
          <Container>
            <SectionHeading
              eyebrow="How we work"
              title="Simple from first call to final delivery"
              className="mb-12"
            />
            <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {steps.map((s, i) => (
                <Reveal as="li" key={s.title} delay={i * 60} className="card relative p-6">
                  <div className="flex items-center justify-between">
                    <span className="border-border text-navy relative flex h-12 w-12 items-center justify-center rounded-xl border">
                      <s.icon className="h-6 w-6" strokeWidth={1.5} aria-hidden />
                      <span
                        className="bg-gold absolute top-2 right-2 h-1.5 w-1.5 rounded-full"
                        aria-hidden
                      />
                    </span>
                    <span className="text-border text-4xl font-bold" aria-hidden>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="mt-5 text-lg">{s.title}</h3>
                  <p className="text-muted mt-2 text-[15px]">{s.text}</p>
                </Reveal>
              ))}
            </ol>
          </Container>
        </section>
      )}

      <CtaStrip />
    </>
  );
}
