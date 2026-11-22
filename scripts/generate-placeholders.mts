/**
 * Generates branded placeholder JPEGs for every image path referenced in src/content/*, and
 * regenerates IMAGES_NEEDED.md so the client knows exactly which photos to supply.
 *
 *   npm run images:placeholders
 *
 * Existing files are never overwritten, so the script is safe to re-run after the client has
 * dropped in real photos — those are reported as "supplied" in IMAGES_NEEDED.md.
 *
 * Runs on Node 22.18+/24 native TypeScript support. `sharp` ships with Next.js.
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import sharp from "sharp";
import { certificates, leadership, siteImages } from "../src/content/company.ts";
import { divisions, getEnabledDivisions } from "../src/content/divisions.ts";

type Kind = "hero" | "product" | "portrait" | "certificate";

interface Needed {
  path: string;
  label: string;
  kind: Kind;
  section: string;
}

const SIZES: Record<Kind, { w: number; h: number; note: string }> = {
  hero: { w: 1920, h: 1080, note: "landscape, at least 1920×1080" },
  product: { w: 800, h: 600, note: "landscape 4:3, at least 800×600" },
  portrait: { w: 600, h: 750, note: "portrait 4:5, at least 600×750, head & shoulders" },
  certificate: { w: 1240, h: 1754, note: "clear scan, A4 portrait" },
};

const root = process.cwd();
const markPath = join(root, "public/brand/logo-mark.png");

function collect(): Needed[] {
  const list: Needed[] = [
    { path: siteImages.homeHero.src, label: "Home hero", kind: "hero", section: "Site pages" },
    { path: siteImages.aboutHero.src, label: "About hero", kind: "hero", section: "Site pages" },
    {
      path: siteImages.aboutStory.src,
      label: "About — who we are",
      kind: "product",
      section: "Site pages",
    },
    {
      path: siteImages.projectsHero.src,
      label: "Projects hero",
      kind: "hero",
      section: "Site pages",
    },
    {
      path: siteImages.contactHero.src,
      label: "Contact hero",
      kind: "hero",
      section: "Site pages",
    },
  ];
  // Disabled divisions are skipped — their images aren't needed until they go live.
  for (const d of getEnabledDivisions()) {
    list.push({ path: d.heroImage, label: `${d.name}`, kind: "hero", section: d.name });
    for (const p of d.products) {
      if (p.image) list.push({ path: p.image, label: p.name, kind: "product", section: d.name });
    }
  }
  for (const l of leadership) {
    if (!l.photo) continue; // shown as an initials card on the site
    list.push({
      path: l.photo,
      label: `${l.name} — ${l.title}`,
      kind: "portrait",
      section: "Leadership",
    });
  }
  for (const c of certificates) {
    list.push({ path: c.image, label: c.name, kind: "certificate", section: "Certificates" });
  }
  return list;
}

const escapeXml = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** Splits a label into at most 3 lines that fit the image width. */
function wrap(text: string, maxChars: number): string[] {
  const words = text.split(" ");
  const lines: string[] = [];
  let line = "";
  for (const w of words) {
    if ((line + " " + w).trim().length > maxChars && line) {
      lines.push(line);
      line = w;
    } else line = (line + " " + w).trim();
  }
  if (line) lines.push(line);
  return lines.slice(0, 3);
}

async function render(item: Needed, file: string) {
  const { w, h } = SIZES[item.kind];
  const fontSize = Math.round(Math.min(w, h) / (item.kind === "hero" ? 14 : 11));
  const lines = wrap(item.label, Math.floor((w * 0.8) / (fontSize * 0.58)));
  const startY = h * 0.62 - ((lines.length - 1) * fontSize * 1.2) / 2;
  const text = lines
    .map(
      (l, i) =>
        `<text x="50%" y="${startY + i * fontSize * 1.2}" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="${fontSize}" fill="#ffffff">${escapeXml(l)}</text>`,
    )
    .join("");

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">
    <defs>
      <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#001a42"/><stop offset="0.6" stop-color="#002d6e"/><stop offset="1" stop-color="#1e4fa3"/>
      </linearGradient>
      <pattern id="p" width="48" height="48" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
        <line x1="0" y1="0" x2="0" y2="48" stroke="#ffffff" stroke-opacity="0.04" stroke-width="18"/>
      </pattern>
    </defs>
    <rect width="100%" height="100%" fill="url(#g)"/>
    <rect width="100%" height="100%" fill="url(#p)"/>
    <rect x="${w / 2 - fontSize}" y="${startY + lines.length * fontSize * 1.2 - fontSize * 0.4}" width="${fontSize * 2}" height="${Math.max(3, fontSize / 8)}" fill="#facc04"/>
    ${text}
    <text x="50%" y="${h - fontSize * 0.9}" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="${Math.round(fontSize * 0.42)}" letter-spacing="3" fill="#facc04" fill-opacity="0.85">PLACEHOLDER — REPLACE WITH PHOTO</text>
  </svg>`;

  // White tile behind the monogram so the navy "M" stays visible on the navy background.
  const markH = Math.round(h * 0.18);
  const mark = await sharp(markPath).resize({ height: markH }).toBuffer();
  const markMeta = await sharp(mark).metadata();
  const pad = Math.round(markH * 0.18);
  const tile = await sharp({
    create: {
      width: markMeta.width! + pad * 2,
      height: markH + pad * 2,
      channels: 4,
      background: { r: 255, g: 255, b: 255, alpha: 0.92 },
    },
  })
    .composite([{ input: mark, left: pad, top: pad }])
    .png()
    .toBuffer();
  const tileMeta = await sharp(tile).metadata();

  await sharp(Buffer.from(svg))
    .composite([
      {
        input: tile,
        left: Math.round((w - tileMeta.width!) / 2),
        top: Math.round(h * 0.38 - tileMeta.height! - fontSize * 0.6),
      },
    ])
    .jpeg({ quality: 78, mozjpeg: true })
    .toFile(file);
}

/**
 * public/images/.placeholders.json lists every path this script generated. A path counts as a
 * placeholder until its line is removed from that file (done when the real photo is dropped in).
 */
async function main() {
  const items = collect();
  const manifestPath = join(root, "public/images/.placeholders.json");
  const generated = new Set<string>(
    existsSync(manifestPath) ? (JSON.parse(readFileSync(manifestPath, "utf8")) as string[]) : [],
  );

  let created = 0;
  for (const item of items) {
    const file = join(root, "public", item.path);
    if (existsSync(file)) continue; // never overwrite — it may be a real photo
    mkdirSync(dirname(file), { recursive: true });
    await render(item, file);
    generated.add(item.path);
    created++;
  }
  writeFileSync(manifestPath, JSON.stringify([...generated].sort(), null, 2) + "\n");
  writeImagesNeeded(items, generated);
  console.log(`Placeholders: ${created} created, ${items.length - created} already present.`);
  console.log("IMAGES_NEEDED.md updated.");
}

function writeImagesNeeded(items: Needed[], placeholders: Set<string>) {
  const sections = new Map<string, Needed[]>();
  for (const i of items) sections.set(i.section, [...(sections.get(i.section) ?? []), i]);

  const pending = items.filter((i) => placeholders.has(i.path)).length;
  let md = `# Images needed\n\n`;
  md += `_Generated by \`npm run images:placeholders\` from \`src/content/\` — do not edit by hand._\n\n`;
  md += `The site currently shows branded placeholders. To use a real photo, save it **with exactly the same file name** in the folder shown (overwrite the placeholder), then delete its line from \`public/images/.placeholders.json\`. JPEG, under ~400 KB each is ideal — the site resizes and optimises images automatically.\n\n`;
  md += `**${pending} of ${items.length}** images are still placeholders.\n\n`;
  md += `| Type | Recommended size |\n| --- | --- |\n`;
  for (const [k, v] of Object.entries(SIZES)) md += `| ${k} | ${v.note} |\n`;
  md += `\nProject photos are **not** listed here — they are uploaded from the admin panel.\n`;
  const disabled = divisions.filter((d) => !d.enabled).map((d) => d.name);
  if (disabled.length)
    md += `Disabled divisions (${disabled.join(", ")}) are not listed until their content is ready.\n`;

  for (const [section, list] of sections) {
    md += `\n## ${section}\n\n| Status | Image | File | Type |\n| --- | --- | --- | --- |\n`;
    for (const i of list) {
      md += `| ${placeholders.has(i.path) ? "⬜ placeholder" : "✅ supplied"} | ${i.label} | \`public${i.path}\` | ${i.kind} |\n`;
    }
  }
  writeFileSync(join(root, "IMAGES_NEEDED.md"), md);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
