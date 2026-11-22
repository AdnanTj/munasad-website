"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, X } from "lucide-react";

export interface TeamMember {
  name: string;
  title: string;
  bio: string;
  photo?: string;
}

/** "Hajiya Samira Abubakar" → "SA" (honorifics skipped). */
function initials(name: string) {
  const words = name.split(/\s+/).filter((w) => !/^(alhaji|hajiya|mr|mrs|ms|dr|engr)\.?$/i.test(w));
  return (words[0]?.[0] ?? "") + (words.length > 1 ? words[words.length - 1][0] : "");
}

/** Photo, or a navy initials card when no photo has been supplied yet. */
function Portrait({ member, sizes, alt }: { member: TeamMember; sizes: string; alt: string }) {
  if (member.photo) {
    return <Image src={member.photo} alt={alt} fill sizes={sizes} className="object-cover" />;
  }
  return (
    <div
      role={alt ? "img" : undefined}
      aria-label={alt || undefined}
      aria-hidden={alt ? undefined : true}
      className="bg-navy absolute inset-0 flex items-center justify-center"
    >
      <span className="text-6xl font-bold tracking-tight text-white">{initials(member.name)}</span>
      <span className="bg-gold absolute bottom-[30%] h-1 w-10 rounded-full" />
    </div>
  );
}

/**
 * Team cards. Clicking a person opens a profile window with their photo, position and full bio.
 * Uses the native <dialog>: focus is trapped, Escape closes it and the page behind is inert.
 */
export function TeamGrid({ members }: { members: TeamMember[] }) {
  const [selected, setSelected] = useState<TeamMember | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (selected && !dialog.open) dialog.showModal();
    if (!selected && dialog.open) dialog.close();
  }, [selected]);

  return (
    <>
      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {members.map((m) => (
          <li key={m.name}>
            <button
              type="button"
              onClick={() => setSelected(m)}
              aria-haspopup="dialog"
              className="card card-hover group flex h-full w-full flex-col overflow-hidden text-left"
            >
              <div className="bg-surface relative aspect-[4/5] w-full">
                <Portrait
                  member={m}
                  alt=""
                  sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <span className="text-navy text-lg font-bold">{m.name}</span>
                <span className="text-gold-dark text-sm font-semibold">{m.title}</span>
                <span className="text-navy mt-4 inline-flex items-center gap-1.5 text-[15px] font-semibold">
                  View profile
                  <ArrowRight
                    className="text-gold h-4 w-4 transition-transform group-hover:translate-x-1"
                    aria-hidden
                  />
                </span>
              </div>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        aria-labelledby="team-dialog-name"
        onClose={() => setSelected(null)}
        // Click on the dimmed backdrop (the dialog element itself, outside the panel) closes it.
        onClick={(e) => e.target === e.currentTarget && setSelected(null)}
        className="rounded-card backdrop:bg-ink/50 m-auto max-h-[90svh] w-[calc(100%-2rem)] max-w-3xl overflow-y-auto bg-white p-0 shadow-2xl backdrop:backdrop-blur-sm open:animate-[team-in_0.25s_ease-out]"
      >
        {selected && (
          <div className="grid sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
            <div className="bg-surface relative aspect-[4/3] sm:aspect-auto sm:min-h-[420px]">
              <Portrait
                member={selected}
                alt={`${selected.name}, ${selected.title}`}
                sizes="(min-width: 640px) 300px, 100vw"
              />
            </div>
            <div className="relative p-6 sm:p-8">
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="text-navy hover:bg-surface absolute top-3 right-3 flex h-11 w-11 items-center justify-center rounded-full"
                aria-label="Close profile"
              >
                <X className="h-5 w-5" aria-hidden />
              </button>
              <p className="eyebrow">Our team</p>
              <h3 id="team-dialog-name" className="mt-2 pr-10 text-2xl">
                {selected.name}
              </h3>
              <p className="text-gold-dark mt-1 font-semibold">{selected.title}</p>
              <p className="text-muted mt-5 whitespace-pre-line">{selected.bio}</p>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
