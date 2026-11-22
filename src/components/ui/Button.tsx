import Link from "next/link";
import { cn } from "@/lib/utils";

type Variant = "primary" | "outline" | "text" | "light";

const variants: Record<Variant, string> = {
  primary: "bg-navy text-white hover:bg-navy-dark px-6",
  outline: "border border-navy/25 text-navy hover:border-navy px-6",
  /** Text button with a gold underline on hover. */
  text: "text-navy underline decoration-transparent decoration-2 underline-offset-[6px] hover:decoration-gold",
  /** White button for navy backgrounds. */
  light: "bg-white text-navy hover:bg-surface px-6",
};

export const buttonClasses = (variant: Variant = "primary", className?: string) =>
  cn(
    "inline-flex min-h-12 items-center justify-center gap-2 rounded-full text-[15px] font-semibold transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-60",
    variants[variant],
    className,
  );

/** A link styled as a button. */
export function ButtonLink({
  href,
  variant = "primary",
  className,
  children,
}: {
  href: string;
  variant?: Variant;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <Link href={href} className={buttonClasses(variant, className)}>
      {children}
    </Link>
  );
}
