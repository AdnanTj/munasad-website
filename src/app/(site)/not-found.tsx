import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export default function NotFound() {
  return (
    <section className="section">
      <Container className="max-w-xl text-center">
        <p className="eyebrow justify-center">404</p>
        <h1 className="text-h2 mt-3">We couldn&apos;t find that page</h1>
        <p className="text-muted mt-4">It may have moved, or the link may be out of date.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <ButtonLink href="/">Back to home</ButtonLink>
          <ButtonLink href="/contact" variant="outline">
            Contact us
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
