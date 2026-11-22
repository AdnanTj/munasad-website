import type { Metadata } from "next";
import Image from "next/image";
import { Eye, Quote, Target } from "lucide-react";
import { aboutText, certificates, leadership, pillars, siteImages } from "@/content/company";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { PageHero } from "@/components/site/PageHero";
import { ValuesList } from "@/components/site/ValuesList";
import { CtaStrip } from "@/components/site/CtaStrip";
import { SubNav } from "@/components/about/SubNav";
import { TeamGrid } from "@/components/about/TeamGrid";

export const metadata: Metadata = {
  title: "About us",
  description:
    "Our story, values, goals and team — Munasad Crestpoint Limited, a CAC-registered Nigerian company in trade, construction and energy.",
};

const subsections = [
  { id: "values", label: "Our values" },
  { id: "goals", label: "Our goals" },
  { id: "team", label: "Our team" },
];

/** Leaves room for the sticky header + sub-menu when jumping to a section. */
const anchor = "scroll-mt-36";

export default function AboutPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ name: "About us" }]}
        eyebrow="About us"
        title="A reliable bridge between quality and the people who need it"
        text="Trade, construction and energy — delivered with integrity from our offices in Abuja, Kano and Kaduna."
        image={siteImages.aboutHero}
      />

      <SubNav items={subsections} />

      {/* Story */}
      <section className="section">
        <Container className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading eyebrow="Our story" title="Who we are" />
            <div className="text-muted mt-5 max-w-prose space-y-4">
              <p>{aboutText.intro}</p>
              <p>{aboutText.name}</p>
            </div>
          </div>
          <div className="rounded-image bg-surface relative aspect-[4/3] overflow-hidden">
            <Image
              src={siteImages.aboutStory.src}
              alt={siteImages.aboutStory.alt}
              fill
              sizes="(min-width: 1024px) 560px, 100vw"
              className="object-cover"
            />
          </div>
        </Container>
      </section>

      {/* Our values */}
      <section id="values" className={`section bg-surface ${anchor}`}>
        <Container>
          <SectionHeading
            eyebrow="Our values"
            title="What we stand for"
            intro="Seven values guide every order we fulfil and every project we build."
            className="mb-12"
          />
          <ValuesList detailed />
        </Container>
      </section>

      {/* Our goals */}
      <section id="goals" className={`section ${anchor}`}>
        <Container>
          <SectionHeading
            eyebrow="Our goals"
            title="Where we are going, and how we get there"
            className="mb-12"
          />
          <div className="grid gap-6 md:grid-cols-2">
            {[
              { title: "Our vision", text: aboutText.vision, icon: Eye },
              { title: "Our mission", text: aboutText.mission, icon: Target },
            ].map((b, i) => (
              <Reveal key={b.title} delay={i * 80} className="card p-8 lg:p-10">
                <b.icon className="text-navy h-7 w-7" strokeWidth={1.5} aria-hidden />
                <h3 className="mt-5 text-2xl">{b.title}</h3>
                <p className="text-muted mt-3">{b.text}</p>
              </Reveal>
            ))}
          </div>

          <h3 className="mt-16 text-xl">Our strategic pillars</h3>
          <ol className="mt-6 grid gap-6 md:grid-cols-3">
            {pillars.map((p, i) => (
              <Reveal
                as="li"
                key={p.title}
                delay={i * 60}
                className="rounded-card bg-surface p-6 sm:p-8"
              >
                <span className="text-gold-dark text-sm font-semibold">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h4 className="mt-2 text-lg">{p.title}</h4>
                <p className="text-muted mt-2 text-[15px]">{p.description}</p>
              </Reveal>
            ))}
          </ol>

          <figure className="mx-auto mt-16 max-w-3xl text-center">
            <Quote className="text-gold mx-auto h-8 w-8" strokeWidth={1.5} aria-hidden />
            <blockquote className="text-navy mt-4 text-xl leading-relaxed font-medium sm:text-2xl">
              “{aboutText.ceoStatement}”
            </blockquote>
            <figcaption className="text-muted mt-4 text-sm">
              — {aboutText.ceoAttribution}
            </figcaption>
          </figure>
        </Container>
      </section>

      {/* Our team */}
      <section id="team" className={`section bg-surface ${anchor}`}>
        <Container>
          <SectionHeading
            eyebrow="Our team"
            title="Board & directors"
            intro="Select a person to see their profile."
            className="mb-12"
          />
          <TeamGrid members={leadership} />
        </Container>
      </section>

      {/* Certificates */}
      <section className="section">
        <Container>
          <SectionHeading
            eyebrow="Compliance"
            title="Registered and certified"
            intro="We are registered with the Corporate Affairs Commission and fully tax compliant. Select a certificate to view it full size."
            className="mb-12"
          />
          <ul className="grid gap-6 sm:grid-cols-2 lg:max-w-3xl">
            {certificates.map((c) => (
              <li key={c.name}>
                <a
                  href={c.image}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="card card-hover group block p-4"
                >
                  <div className="bg-surface relative aspect-[1/1.414] overflow-hidden rounded-xl">
                    <Image
                      src={c.image}
                      alt=""
                      fill
                      sizes="(min-width: 640px) 360px, 100vw"
                      className="object-contain"
                    />
                  </div>
                  <p className="text-navy mt-4 px-2 font-semibold">{c.name}</p>
                </a>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <CtaStrip />
    </>
  );
}
