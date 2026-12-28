import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  ChevronRight,
  Clock,
} from "lucide-react";
import { getAdjacentNotes, getAllNotes, getNoteBySlug } from "@/lib/notes";
import { getSubjectMeta } from "@/lib/subjects";
import { ChapterReader } from "@/components/ChapterReader";

export function generateStaticParams() {
  return getAllNotes().map((n) => ({
    subject: n.subject,
    slug: n.slug,
  }));
}

export default async function ChapterPage({
  params,
}: {
  params: Promise<{ subject: string; slug: string }>;
}) {
  const { subject, slug } = await params;
  const note = await getNoteBySlug(subject, slug);
  if (!note) notFound();

  const meta = getSubjectMeta(note.subject);
  const { prev, next } = getAdjacentNotes(note.subject, note.slug);

  return (
    <div className="mx-auto max-w-5xl">
      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="no-print mb-5 flex flex-wrap items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400"
      >
        <Link href="/" className="hover:text-indigo-600 dark:hover:text-indigo-400">
          Home
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <Link
          href={`/notes/${note.subject}`}
          className="hover:text-indigo-600 dark:hover:text-indigo-400"
        >
          {meta.name}
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <span className="text-slate-700 dark:text-slate-200">
          Chapter {note.chapterNumber}
        </span>
      </nav>

      {/* Chapter Header */}
      <header className="mb-6 border-b border-slate-200 pb-6 dark:border-slate-800">
        <div className="mb-3 flex flex-wrap items-center gap-2">
          <span
            className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold ${meta.badgeBg} ${meta.accent}`}
          >
            {meta.name} · Chapter {note.chapterNumber}
          </span>
          <span className="inline-flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
            <Clock className="h-3.5 w-3.5" />
            {note.readingTimeMinutes} min read
          </span>
          {note.lastUpdated && (
            <span className="inline-flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
              <Calendar className="h-3.5 w-3.5" />
              Updated {note.lastUpdated}
            </span>
          )}
        </div>

        <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
          {note.title}
        </h1>

        {note.tags.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-1.5">
            {note.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-md bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300"
              >
                #{tag}
              </span>
            ))}
          </div>
        )}
      </header>

      {/* Reader (Progress bar, Font-size switcher, Print button, Sticky TOC) */}
      <ChapterReader contentHtml={note.contentHtml} toc={note.toc} />

      {/* Previous / Next Chapter Navigation */}
      <nav
        aria-label="Chapter navigation"
        className="no-print mt-12 grid gap-4 border-t border-slate-200 pt-8 dark:border-slate-800 sm:grid-cols-2"
      >
        {prev ? (
          <Link
            href={`/notes/${prev.subject}/${prev.slug}`}
            className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-4 transition hover:border-indigo-300 hover:shadow-sm dark:border-slate-800 dark:bg-slate-900 dark:hover:border-indigo-700"
          >
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 dark:text-slate-400">
              <ArrowLeft className="h-3.5 w-3.5 transition group-hover:-translate-x-0.5" />
              Previous Chapter
            </span>
            <span className="mt-1 text-sm font-bold text-slate-900 group-hover:text-indigo-600 dark:text-white dark:group-hover:text-indigo-400">
              {prev.title}
            </span>
          </Link>
        ) : (
          <div />
        )}

        {next ? (
          <Link
            href={`/notes/${next.subject}/${next.slug}`}
            className="group flex flex-col items-end rounded-2xl border border-slate-200 bg-white p-4 text-right transition hover:border-indigo-300 hover:shadow-sm dark:border-slate-800 dark:bg-slate-900 dark:hover:border-indigo-700"
          >
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 dark:text-slate-400">
              Next Chapter
              <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
            </span>
            <span className="mt-1 text-sm font-bold text-slate-900 group-hover:text-indigo-600 dark:text-white dark:group-hover:text-indigo-400">
              {next.title}
            </span>
          </Link>
        ) : (
          <div />
        )}
      </nav>
    </div>
  );
}
