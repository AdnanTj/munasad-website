import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

/**
 * "MC" monogram (/public/brand/logo-mark.png) + wordmark.
 * `light` is for the navy footer: the navy mark sits on a small white tile so it stays visible.
 */
export function Logo({ light = false, className }: { light?: boolean; className?: string }) {
  return (
    <Link
      href="/"
      className={cn("flex min-h-11 items-center gap-2.5", className)}
      aria-label="Munasad Crestpoint Limited — home"
    >
      <span
        className={cn("flex shrink-0 items-center", light && "rounded-lg bg-white px-1.5 py-1")}
      >
        <Image
          src="/brand/logo-mark.png"
          alt=""
          width={292}
          height={175}
          loading="eager"
          className="h-8 w-auto sm:h-9"
        />
      </span>
      <span className="leading-tight">
        <span
          className={cn(
            "block text-[15px] font-bold tracking-[-0.01em]",
            light ? "text-white" : "text-navy",
          )}
        >
          Munasad Crestpoint
        </span>
        <span className={cn("block text-xs font-medium", light ? "text-white/60" : "text-muted")}>
          Limited
        </span>
      </span>
    </Link>
  );
}
