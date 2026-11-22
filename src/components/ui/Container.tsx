import { cn } from "@/lib/utils";

/** Centred 1200px content column with consistent side gutters. */
export function Container({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={cn("max-w-site mx-auto w-full px-5 sm:px-6 lg:px-8", className)}>
      {children}
    </div>
  );
}
