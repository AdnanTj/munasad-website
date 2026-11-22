import Image from "next/image";
import Link from "next/link";
import { ChevronRight, House } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/utils";

export interface Crumb {
  name: string;
  href?: string;
}

/**
 * Page hero: short bold headline, one line of subtext, optional actions, and a single rounded
 * image beside it. `size="sm"` is the compact variant for inner pages, which also get a
 * "Home / …" breadcrumb so there's always a one-tap way back to the home page.
 */
export function PageHero({
  eyebrow,
  title,
  text,
  image,
  imageFit = "cover",
  actions,
  footer,
  breadcrumbs,
  size = "sm",
}: {
  eyebrow?: string;
  title: React.ReactNode;
  text?: string;
  image?: { src: string; alt: string };
  /** "contain" shows the whole photo on a soft panel — best for product cut-outs on white. */
  imageFit?: "cover" | "contain";
  actions?: React.ReactNode;
  /** Small row under the actions, e.g. trust points. */
  footer?: React.ReactNode;
  /** Trail after "Home", e.g. [{ name: "Divisions" }, { name: "Solar" }]. */
  breadcrumbs?: Crumb[];
  size?: "sm" | "lg";
}) {
  const lg = size === "lg";
  return (
    <section className={lg ? "pt-8 pb-16 lg:pt-14 lg:pb-24" : "pt-6 pb-12 lg:pt-10 lg:pb-20"}>
      <Container>
        {breadcrumbs && (
          <nav aria-label="Breadcrumb" className="mb-6 lg:mb-8">
            <ol className="text-muted flex flex-wrap items-center gap-1 text-sm">
              <li>
                <Link
                  href="/"
                  className="hover:text-navy inline-flex min-h-9 items-center gap-1.5 rounded-full font-medium"
                >
                  <House className="h-4 w-4" aria-hidden />
                  Home
                </Link>
              </li>
              {breadcrumbs.map((c, i) => (
                <li key={c.name} className="flex items-center gap-1">
                  <ChevronRight className="h-4 w-4 opacity-50" aria-hidden />
                  {c.href && i < breadcrumbs.length - 1 ? (
                    <Link
                      href={c.href}
                      className="hover:text-navy inline-flex min-h-9 items-center"
                    >
                      {c.name}
                    </Link>
                  ) : (
                    <span aria-current="page" className="text-ink font-medium">
                      {c.name}
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}

        <div
          className={
            image
              ? cn(
                  "grid items-center gap-10 lg:gap-16",
                  lg ? "lg:grid-cols-[1.25fr_1fr]" : "lg:grid-cols-2",
                )
              : ""
          }
        >
          <div className={image ? "" : "max-w-3xl"}>
            {eyebrow && <p className="eyebrow mb-4">{eyebrow}</p>}
            <h1 className={lg ? "text-hero" : "text-[clamp(2rem,4vw,3.25rem)] leading-[1.1]"}>
              {title}
            </h1>
            {text && <p className="text-muted mt-5 max-w-prose text-lg sm:text-xl">{text}</p>}
            {actions && (
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">{actions}</div>
            )}
            {footer && <div className="mt-8">{footer}</div>}
          </div>
          {image && (
            <div
              className={cn(
                "rounded-image bg-surface relative overflow-hidden",
                lg ? "aspect-[4/3] lg:aspect-[5/4]" : "aspect-[16/10]",
              )}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                preload
                sizes="(min-width: 1024px) 560px, 100vw"
                className={imageFit === "contain" ? "object-contain p-6 sm:p-10" : "object-cover"}
              />
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}
