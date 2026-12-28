"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Clock, Search, X } from "lucide-react";
import type { NoteSummary } from "@/lib/notes";
import { getSubjectMeta, type SubjectMeta } from "@/lib/subjects";
import { SubjectIcon } from "./SubjectIcon";

interface Props {
  subjects: SubjectMeta[];
  notes: NoteSummary[];
}

export function HomeSearchAndSubjects({ subjects, notes }: Props) {
  const [query, setQuery] = useState("");

  const counts = useMemo(() => {
    const map: Record<string, number> = {};
    for (const note of notes) {
      map[note.subject] = (map[note.subject] ?? 0) + 1;
    }
    return map;
  }, [notes]);

  const trimmed = query.trim().toLowerCase();

  const filteredNotes = useMemo(() => {
    if (!trimmed) return notes;
    return notes.filter((n) => {
      const subjectName = getSubjectMeta(n.subject).name.toLowerCase();
      return (
        n.title.toLowerCase().includes(trimmed) ||
        n.subject.toLowerCase().includes(trimmed) ||
        subjectName.includes(trimmed) ||
        n.tags.some((t) => t.toLowerCase().includes(trimmed))
      );
    });
  }, [notes, trimmed]);

  return (
    <div className="space-y-10">
      {/* Instant Search Bar */}
      <div className="relative mx-auto max-w-2xl">
        <Search className="pointer-events-none absolute top-1/2 left-4 h-5 w-5 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search notes by title, subject, or tag (e.g. Polity, Harappa, UPSC)..."
          aria-label="Search GK notes"
          className="w-full rounded-2xl border border-slate-200 bg-white py-3.5 pr-11 pl-12 text-sm text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:focus:border-indigo-400"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery("")}
            aria-label="Clear search"
            className="absolute top-1/2 right-3.5 -translate-y-1/2 rounded-full p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600 dark:hover:bg-slate-800 dark:hover:text-slate-200"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      {/* Filtered Search Results (shown when searching) */}
      {trimmed ? (
        <section>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              Search Results ({filteredNotes.length})
            </h2>
            <button
              type="button"
              onClick={() => setQuery("")}
              className="text-xs font-medium text-indigo-600 hover:underline dark:text-indigo-400"
            >
              Clear filter
            </button>
          </div>

          {filteredNotes.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center text-sm text-slate-500 dark:border-slate-700 dark:bg-slate-900/50 dark:text-slate-400">
              No chapters found matching &ldquo;{query}&rdquo;. Try searching for{" "}
              <span className="font-medium text-slate-700 dark:text-slate-200">
                Polity
              </span>
              ,{" "}
              <span className="font-medium text-slate-700 dark:text-slate-200">
                Harappa
              </span>
              , or{" "}
              <span className="font-medium text-slate-700 dark:text-slate-200">
                UPSC
              </span>
              .
            </div>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2">
              {filteredNotes.map((note) => {
                const meta = getSubjectMeta(note.subject);
                return (
                  <Link
                    key={`${note.subject}/${note.slug}`}
                    href={`/notes/${note.subject}/${note.slug}`}
                    className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-indigo-300 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:hover:border-indigo-700"
                  >
                    <div>
                      <div className="mb-2 flex items-center justify-between gap-2">
                        <span
                          className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-medium ${meta.badgeBg} ${meta.accent}`}
                        >
                          {meta.name} · Ch. {note.chapterNumber}
                        </span>
                        <span className="inline-flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
                          <Clock className="h-3.5 w-3.5" />
                          {note.readingTimeMinutes} min
                        </span>
                      </div>
                      <h3 className="text-base font-bold text-slate-900 transition group-hover:text-indigo-600 dark:text-white dark:group-hover:text-indigo-400">
                        {note.title}
                      </h3>
                    </div>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {note.tags.slice(0, 4).map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </Link>
                );
              })}
            </div>
          )}
        </section>
      ) : (
        <>
          {/* Subject Category Cards */}
          <section>
            <h2 className="mb-4 text-lg font-bold text-slate-900 dark:text-white">
              Subjects
            </h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {subjects.map((subject) => {
                const count = counts[subject.slug] ?? 0;
                return (
                  <Link
                    key={subject.slug}
                    href={`/notes/${subject.slug}`}
                    className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 transition hover:-translate-y-0.5 hover:border-indigo-300 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:hover:border-indigo-700"
                  >
                    <div>
                      <div className="mb-3 flex items-center justify-between">
                        <span
                          className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border ${subject.badgeBg} ${subject.accent}`}
                        >
                          <SubjectIcon name={subject.icon} className="h-5 w-5" />
                        </span>
                        <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                          {count} {count === 1 ? "chapter" : "chapters"}
                        </span>
                      </div>
                      <h3 className="text-base font-bold text-slate-900 transition group-hover:text-indigo-600 dark:text-white dark:group-hover:text-indigo-400">
                        {subject.name}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                        {subject.shortDesc}
                      </p>
                    </div>
                    <div className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                      Browse notes
                      <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>

          {/* Latest / Featured Chapters */}
          <section>
            <h2 className="mb-4 text-lg font-bold text-slate-900 dark:text-white">
              Available Study Chapters
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {notes.map((note) => {
                const meta = getSubjectMeta(note.subject);
                return (
                  <Link
                    key={`${note.subject}/${note.slug}`}
                    href={`/notes/${note.subject}/${note.slug}`}
                    className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-indigo-300 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:hover:border-indigo-700"
                  >
                    <div>
                      <div className="mb-2 flex items-center justify-between gap-2">
                        <span
                          className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-medium ${meta.badgeBg} ${meta.accent}`}
                        >
                          {meta.name} · Ch. {note.chapterNumber}
                        </span>
                        <span className="inline-flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
                          <Clock className="h-3.5 w-3.5" />
                          {note.readingTimeMinutes} min
                        </span>
                      </div>
                      <h3 className="text-base font-bold text-slate-900 transition group-hover:text-indigo-600 dark:text-white dark:group-hover:text-indigo-400">
                        {note.title}
                      </h3>
                    </div>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {note.tags.slice(0, 4).map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>
        </>
      )}
    </div>
  );
}
