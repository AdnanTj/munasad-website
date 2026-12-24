import "server-only";
import { cache } from "react";
import { db } from "@/lib/db";
import { getEnabledDivisions } from "@/content/divisions";

/**
 * Project data access for the public pages. Only published projects are ever returned.
 * If the database is unreachable, pages fall back to their empty states instead of crashing.
 */

export interface ProjectImageData {
  id: number;
  url: string;
  alt: string | null;
  isCover: boolean;
  sortOrder: number;
}

export interface ProjectSummary {
  id: number;
  title: string;
  slug: string;
  division: string;
  location: string | null;
  summary: string;
  completedAt: Date | null;
  cover: ProjectImageData | null;
}

export interface ProjectDetail extends ProjectSummary {
  client: string | null;
  description: string;
  images: ProjectImageData[];
}

const imageSelect = { id: true, url: true, alt: true, isCover: true, sortOrder: true } as const;
const imageOrder = [
  { isCover: "desc" as const },
  { sortOrder: "asc" as const },
  { id: "asc" as const },
];

const summarySelect = {
  id: true,
  title: true,
  slug: true,
  division: true,
  location: true,
  summary: true,
  completedAt: true,
  images: { select: imageSelect, orderBy: imageOrder, take: 1 },
} as const;

/** Newest first; ongoing projects (no completion date) after dated ones, then by creation. */
const projectOrder = [
  { completedAt: { sort: "desc" as const, nulls: "last" as const } },
  { createdAt: "desc" as const },
];

/** Projects for disabled divisions stay hidden from the public site. */
const visibleWhere = () => ({
  published: true,
  division: { in: getEnabledDivisions().map((d) => d.slug) },
});

async function safely<T>(label: string, fallback: T, run: () => Promise<T>): Promise<T> {
  try {
    return await run();
  } catch (err) {
    const e = err as { code?: string; message?: string; cause?: { code?: string } };
    console.error(
      `[projects] ${label} failed — showing empty state:`,
      e?.code ?? e?.cause?.code ?? "",
      e?.message || String(err),
    );
    return fallback;
  }
}

function toSummary({
  images,
  ...p
}: { images: ProjectImageData[] } & Omit<ProjectSummary, "cover">): ProjectSummary {
  return { ...p, cover: images[0] ?? null };
}

/** Most recent published projects, newest first. */
export async function getLatestProjects(limit = 3): Promise<ProjectSummary[]> {
  return safely("getLatestProjects", [], async () => {
    const rows = await db.project.findMany({
      where: visibleWhere(),
      select: summarySelect,
      orderBy: projectOrder,
      take: limit,
    });
    return rows.map(toSummary);
  });
}

/** All published projects, optionally filtered to one division slug. */
export async function getPublishedProjects(division?: string): Promise<ProjectSummary[]> {
  return safely("getPublishedProjects", [], async () => {
    const where = division ? { ...visibleWhere(), division } : visibleWhere();
    const rows = await db.project.findMany({ where, select: summarySelect, orderBy: projectOrder });
    return rows.map(toSummary);
  });
}

/**
 * A single published project, or null if it doesn't exist / is unpublished.
 * Wrapped in cache() because generateMetadata and the page both ask for it in the same request.
 */
export const getProjectBySlug = cache(async (slug: string): Promise<ProjectDetail | null> => {
  return safely("getProjectBySlug", null, async () => {
    const p = await db.project.findFirst({
      where: { ...visibleWhere(), slug },
      select: {
        ...summarySelect,
        client: true,
        description: true,
        images: { select: imageSelect, orderBy: imageOrder },
      },
    });
    if (!p) return null;
    return { ...p, cover: p.images[0] ?? null };
  });
});
