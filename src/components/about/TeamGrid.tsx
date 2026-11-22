"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, X } from "lucide-react";

export interface TeamMember {
  name: string;
  title: string;
  bio: string;
  photo: string;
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
                <Image
                  src={m.photo}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
                  className="object-cover"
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
        className="rounded-card backdrop:bg-ink/50 m-auto w-[calc(100%-2rem)] max-h-[90svh] max-w-3xl overflow-y-auto bg-white p-0 shadow-2xl backdrop:backdrop-blur-sm open:animate-[team-in_0.25s_ease-out]"
      >
        {selected && (
          <div className="grid sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
            <div className="bg-surface relative aspect-[4/3] sm:aspect-auto sm:min-h-[420px]">
              <Image
                src={selected.photo}
                alt={`${selected.name}, ${selected.title}`}
                fill
                sizes="(min-width: 640px) 300px, 100vw"
                className="object-cover"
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
