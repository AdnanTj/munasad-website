"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useRef, useState, useTransition } from "react";
import { AlertCircle, ImagePlus, Loader2, Star, Trash2 } from "lucide-react";
import {
  addProjectImage,
  deleteImage,
  setCoverImage,
  signUpload,
  updateImageAlt,
} from "@/lib/actions/projects";
import { buttonClasses } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

interface Img {
  id: number;
  url: string;
  alt: string | null;
  isCover: boolean;
}

const MAX_MB = 10;

/** Upload, caption, choose a cover and delete project photos (stored on Cloudinary). */
export function ImageManager({
  projectId,
  images,
  enabled,
}: {
  projectId: number;
  images: Img[];
  enabled: boolean;
}) {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  async function upload(files: FileList) {
    setError(null);
    const list = Array.from(files);
    for (const [i, file] of list.entries()) {
      if (!file.type.startsWith("image/")) {
        setError(`${file.name} is not an image.`);
        continue;
      }
      if (file.size > MAX_MB * 1024 * 1024) {
        setError(`${file.name} is larger than ${MAX_MB} MB.`);
        continue;
      }
      setUploading(`Uploading ${i + 1} of ${list.length}…`);
      try {
        const sig = await signUpload();
        if ("error" in sig) throw new Error(sig.error);
        const body = new FormData();
        body.append("file", file);
        body.append("api_key", sig.apiKey);
        body.append("timestamp", String(sig.timestamp));
        body.append("folder", sig.folder);
        body.append("signature", sig.signature);
        const res = await fetch(`https://api.cloudinary.com/v1_1/${sig.cloudName}/image/upload`, {
          method: "POST",
          body,
        });
        const json = (await res.json()) as {
          secure_url?: string;
          public_id?: string;
          error?: { message: string };
        };
        if (!res.ok || !json.secure_url || !json.public_id)
          throw new Error(json.error?.message ?? "Upload failed.");
        const saved = await addProjectImage(projectId, json.secure_url, json.public_id);
        if (saved.error) throw new Error(saved.error);
      } catch (e) {
        setError(`${file.name}: ${e instanceof Error ? e.message : "upload failed"}`);
      }
    }
    setUploading(null);
    if (inputRef.current) inputRef.current.value = "";
    router.refresh();
  }

  const run = (fn: () => Promise<unknown>) =>
    startTransition(async () => {
      await fn();
      router.refresh();
    });

  return (
    <section className="card p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg">Photos</h2>
          <p className="text-muted text-sm">
            The starred photo is the cover. JPG or PNG, up to {MAX_MB} MB each.
          </p>
        </div>
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          multiple
          className="sr-only"
          id="project-photos"
          disabled={!enabled || Boolean(uploading)}
          onChange={(e) => e.target.files?.length && upload(e.target.files)}
        />
        <label
          htmlFor="project-photos"
          className={cn(
            buttonClasses("outline", "min-h-11 cursor-pointer"),
            (!enabled || uploading) && "pointer-events-none opacity-60",
          )}
        >
          {uploading ? (
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
          ) : (
            <ImagePlus className="h-4 w-4" aria-hidden />
          )}
          {uploading ?? "Add photos"}
        </label>
      </div>

      {!enabled && (
        <p className="rounded-button bg-gold/15 mt-4 p-3 text-sm text-[#7a5a00]">
          Photo uploads are off until Cloudinary is set up: add CLOUDINARY_CLOUD_NAME,
          CLOUDINARY_API_KEY and CLOUDINARY_API_SECRET to .env.local and restart the server.
        </p>
      )}
      {error && (
        <p
          role="alert"
          className="rounded-button mt-4 flex items-start gap-2 bg-red-50 p-3 text-sm text-red-700"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden /> {error}
        </p>
      )}

      {images.length === 0 ? (
        <p className="rounded-button border-border text-muted mt-6 border border-dashed px-4 py-10 text-center text-sm">
          No photos yet. Until you add one, the division&apos;s photo is used on the website.
        </p>
      ) : (
        <ul
          className={cn("mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3", pending && "opacity-60")}
        >
          {images.map((img) => (
            <li key={img.id} className="rounded-button border-border overflow-hidden border">
              <div className="bg-surface relative aspect-[4/3]">
                <Image
                  src={img.url}
                  alt={img.alt ?? ""}
                  fill
                  sizes="300px"
                  className="object-cover"
                />
                {img.isCover && (
                  <span className="bg-navy absolute top-2 left-2 inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-semibold text-white">
                    <Star className="fill-gold text-gold h-3 w-3" aria-hidden /> Cover
                  </span>
                )}
              </div>
              <div className="space-y-2 p-3">
                <label className="sr-only" htmlFor={`alt-${img.id}`}>
                  Photo description
                </label>
                <input
                  id={`alt-${img.id}`}
                  defaultValue={img.alt ?? ""}
                  placeholder="Describe the photo (for accessibility)"
                  maxLength={200}
                  onBlur={(e) =>
                    e.target.value !== (img.alt ?? "") &&
                    run(() => updateImageAlt(img.id, e.target.value))
                  }
                  className="field min-h-10 text-sm"
                />
                <div className="flex justify-between">
                  {!img.isCover ? (
                    <button
                      type="button"
                      onClick={() => run(() => setCoverImage(img.id))}
                      className="text-navy inline-flex min-h-9 items-center gap-1 text-sm font-semibold hover:underline"
                    >
                      <Star className="h-4 w-4" aria-hidden /> Make cover
                    </button>
                  ) : (
                    <span />
                  )}
                  <button
                    type="button"
                    onClick={() => confirm("Delete this photo?") && run(() => deleteImage(img.id))}
                    className="inline-flex min-h-9 items-center gap-1 text-sm font-semibold text-red-600 hover:underline"
                  >
                    <Trash2 className="h-4 w-4" aria-hidden /> Delete
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
