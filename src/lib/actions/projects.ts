"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { db } from "@/lib/db";
import { requireAdmin } from "@/lib/auth/session";
import { divisions } from "@/content/divisions";
import { UPLOAD_FOLDER, cloudinaryConfig, destroyImage, sign } from "@/lib/cloudinary";

export type ProjectFormState = {
  error?: string;
  fieldErrors?: Record<string, string>;
  ok?: boolean;
};

const slugify = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 180);

const optional = (max: number) =>
  z
    .string()
    .trim()
    .max(max)
    .transform((v) => v || null);

const projectSchema = z.object({
  title: z.string().trim().min(3, "Title must be at least 3 characters.").max(160),
  slug: z
    .string()
    .trim()
    .max(180)
    .regex(/^[a-z0-9-]*$/, "Use lowercase letters, numbers and dashes only."),
  division: z.string().refine((v) => divisions.some((d) => d.slug === v), "Choose a division."),
  location: optional(160),
  client: optional(160),
  summary: z
    .string()
    .trim()
    .min(10, "Summary must be at least 10 characters.")
    .max(300, "Keep the summary under 300 characters."),
  description: z.string().trim().min(20, "Description must be at least 20 characters.").max(20000),
  completedAt: z
    .string()
    .trim()
    .transform((v) => (v ? new Date(`${v}T12:00:00Z`) : null))
    .refine((d) => d === null || !Number.isNaN(d.getTime()), "Invalid date."),
  published: z.boolean(),
});

function revalidateProject(slug: string, division: string) {
  revalidatePath("/");
  revalidatePath("/projects");
  revalidatePath(`/projects/${slug}`);
  revalidatePath(`/divisions/${division}`);
  revalidatePath("/admin", "layout");
}

function parseForm(formData: FormData) {
  return projectSchema.safeParse({
    title: formData.get("title") ?? "",
    slug: formData.get("slug") ?? "",
    division: formData.get("division") ?? "",
    location: formData.get("location") ?? "",
    client: formData.get("client") ?? "",
    summary: formData.get("summary") ?? "",
    description: formData.get("description") ?? "",
    completedAt: formData.get("completedAt") ?? "",
    published: formData.get("published") === "on",
  });
}

const idSchema = z.coerce.number().int().positive();

/** Prisma's unique-constraint error, e.g. two saves racing for the same slug. */
const isUniqueClash = (err: unknown) => (err as { code?: string } | null)?.code === "P2002";
const slugTaken: ProjectFormState = {
  error: "Please fix the highlighted fields.",
  fieldErrors: { slug: "This slug is already in use. Try another." },
};

const fieldErrors = (error: z.ZodError) =>
  Object.fromEntries(error.issues.map((i) => [String(i.path[0]), i.message])) as Record<
    string,
    string
  >;

async function uniqueSlug(base: string, exceptId?: number) {
  let slug = base || "project";
  for (let n = 2; ; n++) {
    const clash = await db.project.findFirst({
      where: { slug, ...(exceptId ? { NOT: { id: exceptId } } : {}) },
      select: { id: true },
    });
    if (!clash) return slug;
    slug = `${base}-${n}`;
  }
}

export async function createProject(
  _prev: ProjectFormState,
  formData: FormData,
): Promise<ProjectFormState> {
  await requireAdmin();
  const parsed = parseForm(formData);
  if (!parsed.success)
    return { error: "Please fix the highlighted fields.", fieldErrors: fieldErrors(parsed.error) };
  const data = parsed.data;
  const slug = await uniqueSlug(data.slug || slugify(data.title));
  let project;
  try {
    project = await db.project.create({ data: { ...data, slug } });
  } catch (err) {
    if (isUniqueClash(err)) return slugTaken;
    throw err;
  }
  revalidateProject(slug, data.division);
  redirect(`/admin/projects/${project.id}?created=1`);
}

export async function updateProject(
  _prev: ProjectFormState,
  formData: FormData,
): Promise<ProjectFormState> {
  await requireAdmin();
  const idParsed = idSchema.safeParse(formData.get("id"));
  if (!idParsed.success) return { error: "Invalid project — please reload and try again." };
  const id = idParsed.data;
  const existing = await db.project.findUnique({
    where: { id },
    select: { slug: true, division: true },
  });
  if (!existing) return { error: "This project no longer exists." };
  const parsed = parseForm(formData);
  if (!parsed.success)
    return { error: "Please fix the highlighted fields.", fieldErrors: fieldErrors(parsed.error) };
  const data = parsed.data;
  const slug = await uniqueSlug(data.slug || slugify(data.title), id);
  try {
    await db.project.update({ where: { id }, data: { ...data, slug } });
  } catch (err) {
    if (isUniqueClash(err)) return slugTaken;
    throw err;
  }
  revalidateProject(existing.slug, existing.division);
  revalidateProject(slug, data.division);
  return { ok: true };
}

export async function deleteProject(formData: FormData) {
  await requireAdmin();
  const id = idSchema.parse(formData.get("id"));
  const project = await db.project.findUnique({
    where: { id },
    include: { images: { select: { publicId: true } } },
  });
  if (project) {
    await db.project.delete({ where: { id } });
    await Promise.all(project.images.map((img) => destroyImage(img.publicId)));
    revalidateProject(project.slug, project.division);
  }
  redirect("/admin/projects");
}

// ─── Images ──────────────────────────────────────────────────────────────

/** Short-lived signature so the browser can upload straight to Cloudinary (no server size limit). */
export async function signUpload() {
  await requireAdmin();
  const cfg = cloudinaryConfig();
  if (!cfg)
    return {
      error: "Cloudinary is not configured. Add the CLOUDINARY_* keys to .env.local.",
    } as const;
  const timestamp = Math.floor(Date.now() / 1000);
  return {
    cloudName: cfg.cloudName,
    apiKey: cfg.apiKey,
    timestamp,
    folder: UPLOAD_FOLDER,
    signature: sign({ folder: UPLOAD_FOLDER, timestamp }, cfg.apiSecret),
  } as const;
}

export async function addProjectImage(projectId: number, url: string, publicId: string) {
  await requireAdmin();
  const cfg = cloudinaryConfig();
  // Only accept files that really came from our Cloudinary account and folder.
  if (
    !cfg ||
    !url.startsWith(`https://res.cloudinary.com/${cfg.cloudName}/`) ||
    !publicId.startsWith(`${UPLOAD_FOLDER}/`)
  ) {
    return { error: "Upload rejected." };
  }
  const project = await db.project.findUnique({
    where: { id: projectId },
    select: { slug: true, division: true, _count: { select: { images: true } } },
  });
  if (!project) return { error: "Project not found." };
  await db.projectImage.create({
    data: {
      projectId,
      url,
      publicId,
      isCover: project._count.images === 0,
      sortOrder: project._count.images,
    },
  });
  revalidateProject(project.slug, project.division);
  return { ok: true };
}

async function imageWithProject(imageId: number) {
  return db.projectImage.findUnique({
    where: { id: imageId },
    include: { project: { select: { id: true, slug: true, division: true } } },
  });
}

export async function setCoverImage(imageId: number) {
  await requireAdmin();
  const img = await imageWithProject(imageId);
  if (!img) return;
  await db.$transaction([
    db.projectImage.updateMany({ where: { projectId: img.projectId }, data: { isCover: false } }),
    db.projectImage.update({ where: { id: imageId }, data: { isCover: true } }),
  ]);
  revalidateProject(img.project.slug, img.project.division);
}

export async function updateImageAlt(imageId: number, alt: string) {
  await requireAdmin();
  const img = await imageWithProject(imageId);
  if (!img) return;
  await db.projectImage.update({
    where: { id: imageId },
    data: { alt: alt.trim().slice(0, 200) || null },
  });
  revalidateProject(img.project.slug, img.project.division);
}

export async function deleteImage(imageId: number) {
  await requireAdmin();
  const img = await imageWithProject(imageId);
  if (!img) return;
  await db.projectImage.delete({ where: { id: imageId } });
  // Keep a cover if any photos remain.
  if (img.isCover) {
    const next = await db.projectImage.findFirst({
      where: { projectId: img.projectId },
      orderBy: { sortOrder: "asc" },
    });
    if (next) await db.projectImage.update({ where: { id: next.id }, data: { isCover: true } });
  }
  await destroyImage(img.publicId);
  revalidateProject(img.project.slug, img.project.division);
}
