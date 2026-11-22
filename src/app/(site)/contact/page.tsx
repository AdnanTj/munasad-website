import type { Metadata } from "next";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { company, whatsappLink } from "@/content/company";
import { getDivision, getEnabledDivisions } from "@/content/divisions";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PageHero } from "@/components/site/PageHero";
import { QuoteForm } from "@/components/contact/QuoteForm";

export const metadata: Metadata = {
  title: "Contact & Request a Quote",
  description: `Request a quote or contact ${company.name} — offices in Abuja, Kano and Kaduna. Call ${company.phones[0].display}.`,
};

const iconBox =
  "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border text-navy";

export default async function ContactPage({ searchParams }: PageProps<"/contact">) {
  const raw = (await searchParams).division;
  const defaultDivision = typeof raw === "string" && getDivision(raw) ? raw : "";
  const divisions = getEnabledDivisions().map((d) => ({ slug: d.slug, name: d.name }));
  const hq = company.offices[0];

  return (
    <>
      <PageHero
        breadcrumbs={[{ name: "Contact" }]}
        eyebrow="Contact"
        title="Let's talk about what you need"
        text="Send us a request below, call, or chat on WhatsApp — our team will get back to you promptly."
      />

      <section id="quote" className="scroll-mt-20 pb-16 lg:pb-28">
        <Container className="grid gap-10 lg:grid-cols-[1fr_360px] lg:gap-14">
          <div>
            <h2 className="mb-6 text-2xl">Request a quote</h2>
            <QuoteForm divisions={divisions} defaultDivision={defaultDivision} />
          </div>

          <aside className="space-y-8">
            <div>
              <h2 className="mb-4 text-lg">Call or email</h2>
              <ul className="space-y-3">
                {company.phones.map((p) => (
                  <li key={p.tel}>
                    <a
                      href={`tel:${p.tel}`}
                      className="hover:text-navy flex min-h-11 items-center gap-3 font-medium"
                    >
                      <span className={iconBox}>
                        <Phone className="h-[18px] w-[18px]" strokeWidth={1.5} aria-hidden />
                      </span>
                      {p.display}
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    href={`mailto:${company.email}`}
                    className="hover:text-navy flex min-h-11 items-center gap-3 font-medium break-all"
                  >
                    <span className={iconBox}>
                      <Mail className="h-[18px] w-[18px]" strokeWidth={1.5} aria-hidden />
                    </span>
                    {company.email}
                  </a>
                </li>
                <li>
                  <a
                    href={whatsappLink(
                      "Hello Munasad Crestpoint, I would like to make an enquiry.",
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-navy flex min-h-11 items-center gap-3 font-medium"
                  >
                    <span className={iconBox}>
                      <MessageCircle className="h-[18px] w-[18px]" strokeWidth={1.5} aria-hidden />
                    </span>
                    Chat on WhatsApp
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="mb-4 text-lg">Our offices</h2>
              <ul className="space-y-3">
                {company.offices.map((o) => (
                  <li key={o.city} className="card p-5">
                    <p className="text-navy flex items-center gap-2 font-semibold">
                      <MapPin className="text-gold-dark h-4 w-4" aria-hidden /> {o.city}
                      <span className="text-muted text-sm font-normal">· {o.label}</span>
                    </p>
                    <p className="text-muted mt-1 text-[15px]">{o.address}</p>
                    <a
                      href={o.mapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-navy decoration-gold mt-2 inline-flex min-h-9 items-center text-sm font-semibold underline decoration-2 underline-offset-4"
                    >
                      Get directions
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </Container>
      </section>

      {/* Map */}
      <section className="section bg-surface">
        <Container>
          <SectionHeading
            eyebrow="Visit us"
            title={`Head office — ${hq.city}`}
            intro={hq.address}
            className="mb-8"
          />
          <div className="rounded-image border-border overflow-hidden border bg-white">
            <iframe
              src={hq.embedUrl}
              title={`Map showing our ${hq.city} head office`}
              className="h-[380px] w-full sm:h-[460px]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </Container>
      </section>
    </>
  );
}
