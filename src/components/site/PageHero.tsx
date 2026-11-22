import Image from "next/image";
import { Container } from "@/components/ui/Container";

/**
 * Page hero: short bold headline, one line of subtext, optional actions, and a single rounded
 * image beside it. `size="sm"` is the compact variant for inner pages.
 */
export function PageHero({
  eyebrow,
  title,
  text,
  image,
  actions,
  size = "sm",
}: {
  eyebrow?: string;
  title: React.ReactNode;
  text?: string;
  image?: { src: string; alt: string };
  actions?: React.ReactNode;
  size?: "sm" | "lg";
}) {
  const lg = size === "lg";
  return (
    <section className={lg ? "pt-10 pb-16 lg:pt-16 lg:pb-24" : "pt-10 pb-12 lg:pt-14 lg:pb-20"}>
      <Container className={image ? "grid items-center gap-10 lg:grid-cols-2 lg:gap-16" : ""}>
        <div className={image ? "" : "max-w-3xl"}>
          {eyebrow && <p className="eyebrow mb-4">{eyebrow}</p>}
          <h1 className={lg ? "text-hero" : "text-[clamp(2rem,4vw,3.25rem)] leading-[1.1]"}>
            {title}
          </h1>
          {text && <p className="text-muted mt-5 max-w-prose text-lg sm:text-xl">{text}</p>}
          {actions && (
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">{actions}</div>
          )}
        </div>
        {image && (
          <div
            className={`rounded-image bg-surface relative overflow-hidden ${lg ? "aspect-[4/3] lg:aspect-[5/4]" : "aspect-[16/10]"}`}
          >
            <Image
              src={image.src}
              alt={image.alt}
              fill
              preload
              sizes="(min-width: 1024px) 560px, 100vw"
              className="object-cover"
            />
          </div>
        )}
      </Container>
    </section>
  );
}
