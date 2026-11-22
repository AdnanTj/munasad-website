import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowRight, Check } from "lucide-react";
import { getDivision, getEnabledDivisions } from "@/content/divisions";
import { getPublishedProjects } from "@/lib/projects";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { PageHero } from "@/components/site/PageHero";
import { ProjectGrid } from "@/components/site/ProjectCard";
import { CtaStrip } from "@/components/site/CtaStrip";

// Only enabled divisions exist; anything else is a 404.
export const dynamicParams = false;
export const revalidate = 600;

export function generateStaticParams() {
  return getEnabledDivisions().map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/divisions/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const d = getDivision(slug);
  if (!d) return {};
  return {
    title: d.name,
    description: d.seoDescription,
    openGraph: { title: d.name, description: d.seoDescription, images: [d.heroImage] },
  };
}

export default async function DivisionPage({ params }: PageProps<"/divisions/[slug]">) {
  const { slug } = await params;
  const d = getDivision(slug);
  if (!d) notFound();
  const projects = await getPublishedProjects(d.slug);
  const quoteHref = `/contact?division=${d.slug}#quote`;

  return (
    <>
      <PageHero
        breadcrumbs={[{ name: "Divisions", href: "/#divisions" }, { name: d.name }]}
        eyebrow={d.group === "trade" ? "Trade" : "Construction & Energy"}
        title={d.name}
        text={d.tagline}
        image={{ src: d.heroImage, alt: d.name }}
        actions={
          <ButtonLink href={quoteHref}>
            Request a quote <ArrowRight className="h-4 w-4" aria-hidden />
          </ButtonLink>
        }
      />

      {/* Intro */}
      <section className="section bg-surface">
        <Container className="grid gap-10 lg:grid-cols-[1fr_320px] lg:gap-16">
          <div className="max-w-prose space-y-5 text-lg">
            {d.intro.map((p) => (
              <p key={p.slice(0, 32)}>{p}</p>
            ))}
          </div>
          {d.whoWeServe.length > 0 && (
            <aside className="card self-start p-6">
              <h2 className="text-lg">Who we serve</h2>
              <ul className="mt-4 space-y-2">
                {d.whoWeServe.map((w) => (
                  <li key={w} className="flex items-start gap-2.5 text-[15px]">
                    <Check className="text-gold-dark mt-1 h-4 w-4 shrink-0" aria-hidden />
                    {w}
                  </li>
                ))}
              </ul>
            </aside>
          )}
        </Container>
      </section>

      {/* What we offer */}
      <section id="services" className="section scroll-mt-20">
        <Container>
          <SectionHeading eyebrow="Services" title="What we offer" className="mb-10" />
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {d.offerings.map((o, i) => (
              <Reveal as="li" key={o.title} delay={(i % 3) * 60} className="card p-6 sm:p-8">
                <span className="text-gold-dark text-sm font-semibold">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-2 text-lg">{o.title}</h3>
                <p className="text-muted mt-2 text-[15px]">{o.description}</p>
              </Reveal>
            ))}
          </ul>

          {/* Extra service lines (e.g. Construction: building / roads / design & survey) */}
          {d.sections && d.sections.length > 0 && (
            <div className="mt-12 grid gap-6 lg:grid-cols-3">
              {d.sections.map((s) => (
                <div key={s.title} className="rounded-card bg-surface p-6 sm:p-8">
                  <h3 className="text-lg">{s.title}</h3>
                  <p className="text-muted mt-1 text-[15px]">{s.description}</p>
                  <ul className="mt-4 space-y-2">
                    {s.items.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-[15px]">
                        <Check className="text-gold-dark mt-1 h-4 w-4 shrink-0" aria-hidden />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}
        </Container>
      </section>

      {/* Products / services gallery */}
      {d.products.length > 0 && (
        <section id="products" className="section bg-surface scroll-mt-20">
          <Container>
            <SectionHeading
              eyebrow="Gallery"
              title={d.productsTitle ?? "Products"}
              className="mb-10"
            />
            <ul className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
              {d.products.map((p, i) => (
                <Reveal as="li" key={p.name} delay={(i % 4) * 50} className="card overflow-hidden">
                  <div className="bg-surface relative aspect-[4/3]">
                    <Image
                      src={p.image ?? d.heroImage}
                      alt={p.name}
                      fill
                      sizes="(min-width: 1024px) 280px, 50vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="p-4 sm:p-5">
                    <h3 className="text-[15px] leading-snug sm:text-base">{p.name}</h3>
                    {(p.origin || p.format) && (
                      <p className="text-muted mt-1 text-sm">
                        {[p.format, p.origin && `Origin: ${p.origin}`].filter(Boolean).join(" · ")}
                      </p>
                    )}
                  </div>
                </Reveal>
              ))}
            </ul>
          </Container>
        </section>
      )}

      {/* Related projects (only once there are some) */}
      {projects.length > 0 && (
        <section className="section">
          <Container>
            <SectionHeading eyebrow="Our work" title={`${d.name} projects`} className="mb-10" />
            <ProjectGrid projects={projects} />
          </Container>
        </section>
      )}

      <CtaStrip
        title={`Request a quote for ${d.name}`}
        text="Tell us what you need — quantities, location and timeline — and our team will get back to you promptly."
        href={quoteHref}
      />
    </>
  );
}
