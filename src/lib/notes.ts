import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { remark } from "remark";
import remarkGfm from "remark-gfm";
import remarkHtml from "remark-html";

const NOTES_DIR = path.join(process.cwd(), "content", "notes");

export interface NoteFrontmatter {
  title: string;
  subject: string;
  chapterNumber: number;
  lastUpdated: string;
  tags: string[];
}

export interface NoteSummary extends NoteFrontmatter {
  slug: string;
  readingTimeMinutes: number;
}

export interface TocItem {
  id: string;
  text: string;
  level: 2 | 3;
}

export interface NoteDetail extends NoteSummary {
  contentHtml: string;
  toc: TocItem[];
}

function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .replace(/<[^>]+>/g, "")
    .replace(/[^\w\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}

function estimateReadingTime(markdown: string): number {
  const words = markdown.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 200));
}

function decodeHtmlEntities(str: string): string {
  return str
    .replace(/&#x([0-9a-f]+);/gi, (_m, hex: string) =>
      String.fromCodePoint(parseInt(hex, 16))
    )
    .replace(/&#(\d+);/g, (_m, dec: string) =>
      String.fromCodePoint(parseInt(dec, 10))
    )
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&nbsp;/g, " ");
}

function enhanceHtml(rawHtml: string): { html: string; toc: TocItem[] } {
  const toc: TocItem[] = [];
  const usedIds = new Map<string, number>();

  // Add IDs to h2 and h3 headings and build TOC
  let html = rawHtml.replace(
    /<(h[23])>([\s\S]*?)<\/\1>/gi,
    (_match, tag: string, inner: string) => {
      const level = Number(tag[1]) as 2 | 3;
      const plainText = decodeHtmlEntities(inner.replace(/<[^>]+>/g, "").trim());
      let baseId = slugifyHeading(plainText) || "section";
      const count = usedIds.get(baseId) ?? 0;
      usedIds.set(baseId, count + 1);
      if (count > 0) baseId = `${baseId}-${count}`;

      toc.push({ id: baseId, text: plainText, level });
      return `<${tag} id="${baseId}">${inner}</${tag}>`;
    }
  );

  // Transform GitHub-style alert blockquotes (> [!IMPORTANT] ...) into styled callouts
  html = html.replace(
    /<blockquote>\s*<p>\[!(NOTE|TIP|IMPORTANT|WARNING)\]\s*([\s\S]*?)<\/p>([\s\S]*?)<\/blockquote>/gi,
    (_match, rawType: string, firstPara: string, rest: string) => {
      const type = rawType.toUpperCase();
      const labels: Record<string, string> = {
        NOTE: "Note",
        TIP: "Exam Tip",
        IMPORTANT: "Important",
        WARNING: "Warning",
      };
      const label = labels[type] ?? type;
      return `<div class="callout callout-${type.toLowerCase()}" role="note"><div class="callout-title">${label}</div><div class="callout-body"><p>${firstPara.trim()}</p>${rest}</div></div>`;
    }
  );

  // Wrap tables for horizontal scrolling on mobile
  html = html.replace(
    /<table>([\s\S]*?)<\/table>/gi,
    '<div class="table-wrapper"><table>$1</table></div>'
  );

  return { html, toc };
}

function getAllNoteFilePaths(): { subject: string; slug: string; fullPath: string }[] {
  if (!fs.existsSync(NOTES_DIR)) return [];
  const entries = fs.readdirSync(NOTES_DIR, { withFileTypes: true });
  const results: { subject: string; slug: string; fullPath: string }[] = [];

  for (const entry of entries) {
    if (!entry.isDirectory()) continue;
    const subjectDir = path.join(NOTES_DIR, entry.name);
    const files = fs.readdirSync(subjectDir).filter((f) => f.endsWith(".md"));
    for (const file of files) {
      results.push({
        subject: entry.name,
        slug: file.replace(/\.md$/, ""),
        fullPath: path.join(subjectDir, file),
      });
    }
  }
  return results;
}

export function getAllNotes(): NoteSummary[] {
  const files = getAllNoteFilePaths();
  const notes = files.map(({ subject, slug, fullPath }) => {
    const raw = fs.readFileSync(fullPath, "utf8");
    const { data, content } = matter(raw);
    return {
      slug,
      subject: String(data.subject || subject),
      title: String(data.title || slug),
      chapterNumber: Number(data.chapterNumber ?? 1),
      lastUpdated: String(data.lastUpdated || ""),
      tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
      readingTimeMinutes: estimateReadingTime(content),
    };
  });

  return notes.sort((a, b) => {
    if (a.subject !== b.subject) return a.subject.localeCompare(b.subject);
    return a.chapterNumber - b.chapterNumber;
  });
}

export function getNotesBySubject(subject: string): NoteSummary[] {
  return getAllNotes().filter((n) => n.subject === subject);
}

export async function getNoteBySlug(
  subject: string,
  slug: string
): Promise<NoteDetail | null> {
  const fullPath = path.join(NOTES_DIR, subject, `${slug}.md`);
  if (!fs.existsSync(fullPath)) return null;

  const raw = fs.readFileSync(fullPath, "utf8");
  const { data, content } = matter(raw);

  const processed = await remark()
    .use(remarkGfm)
    .use(remarkHtml, { sanitize: false })
    .process(content);

  const { html, toc } = enhanceHtml(processed.toString());

  return {
    slug,
    subject: String(data.subject || subject),
    title: String(data.title || slug),
    chapterNumber: Number(data.chapterNumber ?? 1),
    lastUpdated: String(data.lastUpdated || ""),
    tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
    readingTimeMinutes: estimateReadingTime(content),
    contentHtml: html,
    toc,
  };
}

export function getAdjacentNotes(subject: string, slug: string): {
  prev: NoteSummary | null;
  next: NoteSummary | null;
} {
  const all = getAllNotes();
  const idx = all.findIndex((n) => n.subject === subject && n.slug === slug);
  if (idx === -1) return { prev: null, next: null };
  return {
    prev: idx > 0 ? all[idx - 1] : null,
    next: idx < all.length - 1 ? all[idx + 1] : null,
  };
}
