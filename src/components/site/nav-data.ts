import { divisionGroups, getDivisionsByGroup, type DivisionGroup } from "@/content/divisions";

/** Minimal division info passed to client components (keeps full content out of the JS bundle). */
export interface NavDivision {
  slug: string;
  name: string;
  summary: string;
}

export interface NavGroup {
  key: DivisionGroup;
  label: string;
  items: NavDivision[];
}

export function getNavGroups(): NavGroup[] {
  return (Object.keys(divisionGroups) as DivisionGroup[]).map((key) => ({
    key,
    label: divisionGroups[key].label,
    items: getDivisionsByGroup(key).map((d) => ({
      slug: d.slug,
      name: d.name,
      summary: d.summary,
    })),
  }));
}

export const pageLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Projects", href: "/projects" },
  { name: "Contact", href: "/contact" },
];
