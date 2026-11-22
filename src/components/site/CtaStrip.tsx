import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";

/** Simple closing call-to-action strip. Division pages pass their own title and quote link. */
export function CtaStrip({
  title = "Have a project or a supply need?",
  text = "Tell us what you need and our team will reply within one business day.",
  href = "/contact#quote",
  label = "Request a Quote",
}: {
  title?: string;
  text?: string;
  href?: string;
  label?: string;
}) {
  return (
    <section className="section">
      <Container>
        <div className="rounded-card bg-navy flex flex-col gap-6 px-6 py-10 sm:px-10 md:flex-row md:items-center md:justify-between lg:px-14 lg:py-14">
          <div className="max-w-xl">
            <h2 className="text-2xl text-white sm:text-3xl">{title}</h2>
            <p className="mt-2 text-white/70">{text}</p>
          </div>
          <ButtonLink href={href} variant="light" className="shrink-0">
            {label} <ArrowRight className="text-gold-dark h-4 w-4" aria-hidden />
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
