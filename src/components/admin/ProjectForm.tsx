"use client";

import { useActionState, useState } from "react";
import { AlertCircle, Check, Loader2 } from "lucide-react";
import { createProject, updateProject, type ProjectFormState } from "@/lib/actions/projects";
import { buttonClasses } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

export interface ProjectFormValues {
  id?: number;
  title: string;
  slug: string;
  division: string;
  location: string;
  client: string;
  summary: string;
  description: string;
  completedAt: string; // yyyy-mm-dd or ""
  published: boolean;
}

const toSlug = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

export function ProjectForm({
  values,
  divisions,
}: {
  values: ProjectFormValues;
  divisions: { slug: string; name: string }[];
}) {
  const isNew = !values.id;
  const [state, action, pending] = useActionState<ProjectFormState, FormData>(
    isNew ? createProject : updateProject,
    {},
  );
  const [title, setTitle] = useState(values.title);
  const [slug, setSlug] = useState(values.slug);
  const [slugTouched, setSlugTouched] = useState(!isNew);
  const [summary, setSummary] = useState(values.summary);
  const fe = state.fieldErrors ?? {};

  const field = (name: string) => ({
    id: `p-${name}`,
    name,
    "aria-invalid": fe[name] ? true : undefined,
    "aria-describedby": fe[name] ? `p-${name}-error` : undefined,
    className: cn("field", fe[name] && "border-red-500"),
  });
  const err = (name: string) =>
    fe[name] ? (
      <p id={`p-${name}-error`} className="mt-1.5 text-sm text-red-600">
        {fe[name]}
      </p>
    ) : null;
  const label = (name: string, text: string, optional = false) => (
    <label htmlFor={`p-${name}`} className="mb-1.5 block text-sm font-semibold">
      {text}
      {optional && <span className="text-muted font-normal"> (optional)</span>}
    </label>
  );

  return (
    <form action={action} className="card space-y-5 p-6">
      {values.id && <input type="hidden" name="id" value={values.id} />}

      <div>
        {label("title", "Title")}
        <input
          {...field("title")}
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
            if (!slugTouched) setSlug(toSlug(e.target.value));
          }}
          required
          maxLength={160}
        />
        {err("title")}
      </div>

      <div>
        {label("slug", "Web address")}
        <div className="rounded-button border-border bg-surface focus-within:border-navy focus-within:ring-gold/60 flex items-center border focus-within:ring-2">
          <span className="text-muted pl-4 text-sm">/projects/</span>
          <input
            {...field("slug")}
            value={slug}
            onChange={(e) => {
              setSlugTouched(true);
              setSlug(toSlug(e.target.value));
            }}
            maxLength={180}
            className="rounded-r-button min-h-12 w-full bg-transparent px-1 focus:outline-none"
          />
        </div>
        {err("slug")}
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          {label("division", "Division")}
          <select {...field("division")} defaultValue={values.division} required>
            <option value="" disabled>
              Choose…
            </option>
            {divisions.map((d) => (
              <option key={d.slug} value={d.slug}>
                {d.name}
              </option>
            ))}
          </select>
          {err("division")}
        </div>
        <div>
          {label("completedAt", "Completion date", true)}
          <input {...field("completedAt")} type="date" defaultValue={values.completedAt} />
          <p className="text-muted mt-1 text-xs">Leave empty for ongoing projects.</p>
          {err("completedAt")}
        </div>
        <div>
          {label("location", "Location", true)}
          <input
            {...field("location")}
            defaultValue={values.location}
            maxLength={160}
            placeholder="e.g. Kano State"
          />
          {err("location")}
        </div>
        <div>
          {label("client", "Client", true)}
          <input {...field("client")} defaultValue={values.client} maxLength={160} />
          {err("client")}
        </div>
      </div>

      <div>
        {label("summary", "Short summary")}
        <textarea
          {...field("summary")}
          value={summary}
          onChange={(e) => setSummary(e.target.value)}
          rows={2}
          maxLength={300}
          className={cn(field("summary").className, "py-3")}
        />
        <p className="text-muted mt-1 text-xs">Shown on project cards. {summary.length}/300</p>
        {err("summary")}
      </div>

      <div>
        {label("description", "Full description")}
        <textarea
          {...field("description")}
          defaultValue={values.description}
          rows={8}
          className={cn(field("description").className, "py-3")}
        />
        <p className="text-muted mt-1 text-xs">Line breaks are kept.</p>
        {err("description")}
      </div>

      <label className="rounded-button border-border flex items-start gap-3 border p-4">
        <input
          type="checkbox"
          name="published"
          defaultChecked={values.published}
          className="accent-navy mt-1 h-4 w-4"
        />
        <span>
          <span className="block font-semibold">Published</span>
          <span className="text-muted text-sm">
            Visible on the public website. Leave unticked to keep it as a draft.
          </span>
        </span>
      </label>

      {state.error && (
        <p
          role="alert"
          className="rounded-button flex items-start gap-2 bg-red-50 p-3 text-sm text-red-700"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden /> {state.error}
        </p>
      )}

      <div className="flex items-center gap-3">
        <button type="submit" disabled={pending} className={buttonClasses("primary")}>
          {pending && <Loader2 className="h-4 w-4 animate-spin" aria-hidden />}
          {isNew ? "Create project" : "Save changes"}
        </button>
        {state.ok && !pending && (
          <span role="status" className="flex items-center gap-1 text-sm text-green-700">
            <Check className="h-4 w-4" aria-hidden /> Saved
          </span>
        )}
      </div>
    </form>
  );
}
