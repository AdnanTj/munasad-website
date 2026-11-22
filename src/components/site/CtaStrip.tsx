import { ArrowRight, MessageCircle } from "lucide-react";
import { whatsappLink } from "@/content/company";
import { Container } from "@/components/ui/Container";
import { ButtonLink, buttonClasses } from "@/components/ui/Button";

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
        <div className="bg-navy rounded-card relative flex flex-col gap-8 overflow-hidden px-6 py-10 sm:px-10 lg:flex-row lg:items-center lg:justify-between lg:px-14 lg:py-14">
          <div className="relative max-w-xl">
            <h2 className="text-2xl text-white sm:text-3xl">{title}</h2>
            <p className="mt-2 text-white/70">{text}</p>
          </div>
          <div className="relative flex shrink-0 flex-col gap-3 sm:flex-row">
            <ButtonLink href={href} variant="light">
              {label} <ArrowRight className="text-gold-dark h-4 w-4" aria-hidden />
            </ButtonLink>
            <a
              href={whatsappLink("Hello Munasad Crestpoint, I would like to make an enquiry.")}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonClasses(
                "outline",
                "border-white/30 text-white hover:border-white hover:bg-white/5",
              )}
            >
              <MessageCircle className="h-4 w-4" aria-hidden /> WhatsApp us
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
