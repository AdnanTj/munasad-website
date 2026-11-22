import type { MetadataRoute } from "next";
import { getEnabledDivisions } from "@/content/divisions";
import { getPublishedProjects } from "@/lib/projects";
import { siteUrl } from "@/lib/site-url";

// Rebuilt at most hourly so newly published projects are listed.
export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pages = [
    { path: "", priority: 1 },
    { path: "/about", priority: 0.8 },
    { path: "/projects", priority: 0.8 },
    { path: "/contact", priority: 0.9 },
  ].map((p) => ({
    url: `${siteUrl}${p.path}`,
    changeFrequency: "monthly" as const,
    priority: p.priority,
  }));

  const divisions = getEnabledDivisions().map((d) => ({
    url: `${siteUrl}/divisions/${d.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.9,
  }));

  const projects = (await getPublishedProjects()).map((p) => ({
    url: `${siteUrl}/projects/${p.slug}`,
    lastModified: p.completedAt ?? undefined,
    changeFrequency: "yearly" as const,
    priority: 0.6,
  }));

  return [...pages, ...divisions, ...projects];
}
