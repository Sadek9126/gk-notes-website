export interface SubjectMeta {
  slug: string;
  name: string;
  shortDesc: string;
  icon: string;
  accent: string;
  badgeBg: string;
}

export const SUBJECTS: SubjectMeta[] = [
  {
    slug: "history",
    name: "History",
    shortDesc: "Ancient, Medieval, Modern India & Art & Culture",
    icon: "ScrollText",
    accent: "text-amber-600 dark:text-amber-400",
    badgeBg: "bg-amber-50 dark:bg-amber-950/50 border-amber-200 dark:border-amber-800/60",
  },
  {
    slug: "geography",
    name: "Geography",
    shortDesc: "Indian & World Geography, Climate, Rivers & Maps",
    icon: "Globe2",
    accent: "text-emerald-600 dark:text-emerald-400",
    badgeBg: "bg-emerald-50 dark:bg-emerald-950/50 border-emerald-200 dark:border-emerald-800/60",
  },
  {
    slug: "polity",
    name: "Polity",
    shortDesc: "Constitution, Parliament, Judiciary & Governance",
    icon: "Scale",
    accent: "text-indigo-600 dark:text-indigo-400",
    badgeBg: "bg-indigo-50 dark:bg-indigo-950/50 border-indigo-200 dark:border-indigo-800/60",
  },
  {
    slug: "economy",
    name: "Economy",
    shortDesc: "Budget, Banking, Monetary Policy & Schemes",
    icon: "TrendingUp",
    accent: "text-sky-600 dark:text-sky-400",
    badgeBg: "bg-sky-50 dark:bg-sky-950/50 border-sky-200 dark:border-sky-800/60",
  },
  {
    slug: "general-science",
    name: "General Science",
    shortDesc: "Physics, Chemistry, Biology & Everyday Science",
    icon: "FlaskConical",
    accent: "text-purple-600 dark:text-purple-400",
    badgeBg: "bg-purple-50 dark:bg-purple-950/50 border-purple-200 dark:border-purple-800/60",
  },
  {
    slug: "current-affairs",
    name: "Current Affairs",
    shortDesc: "National, International, Awards, Sports & Reports",
    icon: "Newspaper",
    accent: "text-rose-600 dark:text-rose-400",
    badgeBg: "bg-rose-50 dark:bg-rose-950/50 border-rose-200 dark:border-rose-800/60",
  },
];

export function getSubjectMeta(slug: string): SubjectMeta {
  const found = SUBJECTS.find((s) => s.slug === slug);
  if (found) return found;
  const formatted = slug
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
  return {
    slug,
    name: formatted,
    shortDesc: `Study notes for ${formatted}`,
    icon: "BookOpen",
    accent: "text-slate-600 dark:text-slate-400",
    badgeBg: "bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-700",
  };
}
