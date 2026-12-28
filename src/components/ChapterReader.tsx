"use client";

import { useEffect, useRef, useState } from "react";
import { List, Printer, Type } from "lucide-react";
import type { TocItem } from "@/lib/notes";

type FontSize = "sm" | "md" | "lg";

const FONT_CLASS: Record<FontSize, string> = {
  sm: "text-sm sm:text-[15px]",
  md: "text-base sm:text-[17px]",
  lg: "text-lg sm:text-[19px]",
};

interface ChapterReaderProps {
  contentHtml: string;
  toc: TocItem[];
}

export function ChapterReader({ contentHtml, toc }: ChapterReaderProps) {
  const [fontSize, setFontSize] = useState<FontSize>("md");
  const [progress, setProgress] = useState(0);
  const [activeId, setActiveId] = useState<string>(toc[0]?.id ?? "");
  const [mobileTocOpen, setMobileTocOpen] = useState(false);
  const [isDark, setIsDark] = useState(false);
  const articleRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const saved = localStorage.getItem("gk-font-size") as FontSize | null;
    if (saved === "sm" || saved === "md" || saved === "lg") {
      setFontSize(saved);
    }

    const updateDark = () => {
      setIsDark(document.documentElement.classList.contains("dark"));
    };
    updateDark();

    const observer = new MutationObserver(updateDark);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });
    return () => observer.disconnect();
  }, []);

  // Render Mermaid code blocks inside the article as responsive SVGs
  useEffect(() => {
    const container = articleRef.current;
    if (!container) return;

    const codeBlocks = Array.from(
      container.querySelectorAll<HTMLElement>("pre > code.language-mermaid")
    );
    const existingDiagrams = Array.from(
      container.querySelectorAll<HTMLElement>("[data-mermaid-source]")
    );

    if (codeBlocks.length === 0 && existingDiagrams.length === 0) return;

    let cancelled = false;

    (async () => {
      const mermaid = (await import("mermaid")).default;
      mermaid.initialize({
        startOnLoad: false,
        theme: isDark ? "dark" : "default",
        securityLevel: "loose",
        fontFamily: "inherit",
      });

      // First-time conversion from <pre><code class="language-mermaid">
      for (let i = 0; i < codeBlocks.length; i++) {
        if (cancelled) return;
        const codeEl = codeBlocks[i];
        const preEl = codeEl.parentElement;
        if (!preEl) continue;

        const source = codeEl.textContent ?? "";
        const wrapper = document.createElement("div");
        wrapper.className = "mermaid-diagram";
        wrapper.setAttribute("data-mermaid-source", source);

        try {
          const id = `mermaid-svg-${Date.now()}-${i}`;
          const { svg } = await mermaid.render(id, source);
          if (cancelled) return;
          wrapper.innerHTML = svg;
          preEl.replaceWith(wrapper);
        } catch {
          // Leave raw code block if diagram syntax fails to parse
        }
      }

      // Re-render already-converted diagrams when dark/light mode toggles
      for (let i = 0; i < existingDiagrams.length; i++) {
        if (cancelled) return;
        const wrapper = existingDiagrams[i];
        const source = wrapper.getAttribute("data-mermaid-source") ?? "";
        if (!source) continue;

        try {
          const id = `mermaid-svg-rerender-${Date.now()}-${i}`;
          const { svg } = await mermaid.render(id, source);
          if (cancelled) return;
          wrapper.innerHTML = svg;
        } catch {
          // Keep previous SVG on failure
        }
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [contentHtml, isDark]);

  const changeFontSize = (size: FontSize) => {
    setFontSize(size);
    localStorage.setItem("gk-font-size", size);
  };

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
      setProgress(pct);

      // Highlight active heading in TOC
      let current = toc[0]?.id ?? "";
      for (const item of toc) {
        const el = document.getElementById(item.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 120) {
            current = item.id;
          }
        }
      }
      setActiveId(current);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [toc]);

  return (
    <>
      {/* Top Reading Progress Bar */}
      <div
        className="no-print fixed top-14 right-0 left-0 z-30 h-1 bg-transparent"
        aria-hidden="true"
      >
        <div
          className="h-full bg-indigo-600 transition-[width] duration-100 dark:bg-indigo-400"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Controls Bar: Font-size switcher + Mobile TOC toggle + Print */}
      <div className="no-print mb-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center gap-2">
          <Type className="h-4 w-4 text-slate-400" />
          <span className="hidden text-xs font-medium text-slate-500 dark:text-slate-400 sm:inline">
            Text size:
          </span>
          <div className="inline-flex rounded-lg border border-slate-200 p-0.5 dark:border-slate-700">
            {(
              [
                { id: "sm", label: "S" },
                { id: "md", label: "M" },
                { id: "lg", label: "L" },
              ] as { id: FontSize; label: string }[]
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => changeFontSize(opt.id)}
                className={`rounded-md px-2.5 py-1 text-xs font-semibold transition ${
                  fontSize === opt.id
                    ? "bg-indigo-600 text-white"
                    : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
                }`}
                aria-label={`Font size ${opt.label}`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-2">
          {toc.length > 0 && (
            <button
              type="button"
              onClick={() => setMobileTocOpen((v) => !v)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800 lg:hidden"
            >
              <List className="h-3.5 w-3.5" />
              Contents
            </button>
          )}
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          >
            <Printer className="h-3.5 w-3.5" />
            Print / PDF
          </button>
        </div>
      </div>

      {/* Collapsible Mobile TOC */}
      {mobileTocOpen && toc.length > 0 && (
        <nav
          aria-label="Table of contents"
          className="no-print mb-6 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900 lg:hidden"
        >
          <p className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Table of Contents
          </p>
          <ul className="space-y-1.5 text-sm">
            {toc.map((item) => (
              <li key={item.id} className={item.level === 3 ? "pl-4" : ""}>
                <a
                  href={`#${item.id}`}
                  onClick={() => setMobileTocOpen(false)}
                  className="block text-slate-600 hover:text-indigo-600 dark:text-slate-300 dark:hover:text-indigo-400"
                >
                  {item.text}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}

      {/* Main Content + Sticky Desktop TOC */}
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_240px]">
        <article
          ref={articleRef}
          className={`note-content ${FONT_CLASS[fontSize]}`}
          dangerouslySetInnerHTML={{ __html: contentHtml }}
        />

        {toc.length > 0 && (
          <aside className="no-print hidden lg:block">
            <div className="sticky top-24 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
              <p className="mb-3 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                On this page
              </p>
              <ul className="space-y-2 text-xs leading-snug">
                {toc.map((item) => {
                  const isActive = activeId === item.id;
                  return (
                    <li
                      key={item.id}
                      className={item.level === 3 ? "pl-3" : ""}
                    >
                      <a
                        href={`#${item.id}`}
                        className={`block border-l-2 py-0.5 pl-2.5 transition ${
                          isActive
                            ? "border-indigo-600 font-semibold text-indigo-600 dark:border-indigo-400 dark:text-indigo-400"
                            : "border-transparent text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200"
                        }`}
                      >
                        {item.text}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          </aside>
        )}
      </div>
    </>
  );
}
