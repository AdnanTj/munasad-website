import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Division } from "@/content/divisions";

/** Division card: image, name, one-line summary. */
export function DivisionCard({ division }: { division: Division }) {
  return (
    <Link
      href={`/divisions/${division.slug}`}
      className="card card-hover group flex h-full flex-col overflow-hidden"
    >
      <div className="bg-surface relative aspect-[16/10]">
        <Image
          src={division.heroImage}
          alt=""
          fill
          sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
          className="object-cover"
        />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-xl">{division.name}</h3>
        <p className="text-muted mt-2 flex-1 text-[15px]">{division.summary}</p>
        <span className="text-navy mt-5 inline-flex items-center gap-1.5 text-[15px] font-semibold">
          Learn more
          <ArrowRight
            className="text-gold h-4 w-4 transition-transform group-hover:translate-x-1"
            aria-hidden
          />
        </span>
      </div>
    </Link>
  );
}
