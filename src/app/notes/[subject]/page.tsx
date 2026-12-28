import Link from "next/link";
import { ArrowLeft, Clock, FileText } from "lucide-react";
import { getNotesBySubject } from "@/lib/notes";
import { getSubjectMeta, SUBJECTS } from "@/lib/subjects";
import { SubjectIcon } from "@/components/SubjectIcon";

export function generateStaticParams() {
  return SUBJECTS.map((s) => ({ subject: s.slug }));
}

export default async function SubjectPage({
  params,
}: {
  params: Promise<{ subject: string }>;
}) {
  const { subject } = await params;
  const meta = getSubjectMeta(subject);
  const notes = getNotesBySubject(subject);

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 transition hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to all subjects
      </Link>

      <div className="flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
        <span
          className={`inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border ${meta.badgeBg} ${meta.accent}`}
        >
          <SubjectIcon name={meta.icon} className="h-6 w-6" />
        </span>
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            {meta.name}
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            {meta.shortDesc}
          </p>
          <p className="mt-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
            {notes.length} {notes.length === 1 ? "chapter" : "chapters"} available
          </p>
        </div>
      </div>

      {notes.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center dark:border-slate-700 dark:bg-slate-900/50">
          <FileText className="mx-auto h-8 w-8 text-slate-400" />
          <p className="mt-3 text-sm font-medium text-slate-700 dark:text-slate-200">
            No chapters added for {meta.name} yet.
          </p>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Add Markdown files inside{" "}
            <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono dark:bg-slate-800">
              content/notes/{subject}/
            </code>{" "}
            to publish them here automatically.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {notes.map((note) => (
            <Link
              key={note.slug}
              href={`/notes/${note.subject}/${note.slug}`}
              className="group block rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-indigo-300 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:hover:border-indigo-700"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                  Chapter {note.chapterNumber}
                </span>
                <span className="inline-flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
                  <Clock className="h-3.5 w-3.5" />
                  {note.readingTimeMinutes} min read
                </span>
              </div>
              <h2 className="mt-1.5 text-lg font-bold text-slate-900 transition group-hover:text-indigo-600 dark:text-white dark:group-hover:text-indigo-400">
                {note.title}
              </h2>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {note.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
