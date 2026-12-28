import { getAllNotes } from "@/lib/notes";
import { SUBJECTS } from "@/lib/subjects";
import { HomeSearchAndSubjects } from "@/components/HomeSearchAndSubjects";

export default function HomePage() {
  const notes = getAllNotes();

  return (
    <div className="space-y-8">
      {/* Hero */}
      <section className="mx-auto max-w-2xl pt-2 text-center sm:pt-4">
        <span className="inline-flex items-center rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700 dark:border-indigo-800 dark:bg-indigo-950/60 dark:text-indigo-300">
          UPSC · SSC · State PSC · Banking · TET
        </span>
        <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
          Crisp, Revision-Ready{" "}
          <span className="text-indigo-600 dark:text-indigo-400">
            GK Study Notes
          </span>
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400 sm:text-base">
          Fast, mobile-first notes organized by subject with structured tables,
          exam callouts, instant search, and print-ready PDF formatting.
        </p>
      </section>

      <HomeSearchAndSubjects subjects={SUBJECTS} notes={notes} />
    </div>
  );
}
