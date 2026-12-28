"use client";

import { memo, useEffect, useId, useState } from "react";
import { Maximize2, Minus, Plus, RotateCcw, X } from "lucide-react";

interface MermaidDiagramProps {
  chart: string;
  isDark: boolean;
}

export const MermaidDiagram = memo(function MermaidDiagram({
  chart,
  isDark,
}: MermaidDiagramProps) {
  const reactId = useId();
  const baseId = `mermaid-${reactId.replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const [svg, setSvg] = useState<string>("");
  const [error, setError] = useState<boolean>(false);
  const [zoom, setZoom] = useState<number>(1);
  const [expanded, setExpanded] = useState<boolean>(false);

  useEffect(() => {
    let cancelled = false;

    (async () => {
      try {
        const mermaid = (await import("mermaid")).default;
        mermaid.initialize({
          startOnLoad: false,
          theme: isDark ? "dark" : "default",
          securityLevel: "loose",
          fontFamily: "inherit",
          flowchart: {
            useMaxWidth: false,
          },
        });

        const renderId = `${baseId}-${isDark ? "d" : "l"}`;
        const { svg: renderedSvg } = await mermaid.render(renderId, chart);
        if (!cancelled) {
          setSvg(renderedSvg);
          setError(false);
        }
      } catch {
        if (!cancelled) {
          setError(true);
        }
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [chart, isDark, baseId]);

  if (error) {
    return (
      <pre className="my-5 overflow-x-auto rounded-xl border border-slate-200 bg-slate-100 p-4 text-xs text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
        <code>{chart}</code>
      </pre>
    );
  }

  return (
    <>
      <div className="my-6 overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900/70">
        {/* Diagram Toolbar */}
        <div className="no-print flex items-center justify-between border-b border-slate-200/80 bg-slate-50/80 px-3 py-1.5 text-xs text-slate-500 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400">
          <span className="font-medium">Diagram</span>
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => setZoom((z) => Math.max(0.5, Number((z - 0.15).toFixed(2))))}
              aria-label="Zoom out"
              className="rounded p-1 hover:bg-slate-200/70 dark:hover:bg-slate-800"
            >
              <Minus className="h-3.5 w-3.5" />
            </button>
            <span className="min-w-[3rem] text-center font-mono text-[11px]">
              {Math.round(zoom * 100)}%
            </span>
            <button
              type="button"
              onClick={() => setZoom((z) => Math.min(2.5, Number((z + 0.15).toFixed(2))))}
              aria-label="Zoom in"
              className="rounded p-1 hover:bg-slate-200/70 dark:hover:bg-slate-800"
            >
              <Plus className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setZoom(1)}
              aria-label="Reset zoom"
              className="rounded p-1 hover:bg-slate-200/70 dark:hover:bg-slate-800"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setExpanded(true)}
              aria-label="Expand diagram"
              className="ml-1 rounded p-1 hover:bg-slate-200/70 dark:hover:bg-slate-800"
            >
              <Maximize2 className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Horizontally scrollable diagram canvas */}
        <div className="mermaid-diagram overflow-x-auto p-4">
          {svg ? (
            <div
              className="inline-block min-w-max origin-top-left transition-transform duration-150"
              style={{ transform: `scale(${zoom})` }}
              dangerouslySetInnerHTML={{ __html: svg }}
            />
          ) : (
            <div className="py-6 text-center text-xs text-slate-400">
              Rendering diagram...
            </div>
          )}
        </div>
      </div>

      {/* Fullscreen Expand Modal */}
      {expanded && svg && (
        <div
          className="no-print fixed inset-0 z-50 flex flex-col bg-slate-950/80 p-4 backdrop-blur-sm sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label="Expanded diagram"
        >
          <div className="mb-3 flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={() => setExpanded(false)}
              className="inline-flex items-center gap-1.5 rounded-lg bg-white px-3 py-1.5 text-xs font-semibold text-slate-900 shadow hover:bg-slate-100 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
            >
              <X className="h-4 w-4" />
              Close
            </button>
          </div>
          <div className="flex-1 overflow-auto rounded-2xl bg-white p-6 dark:bg-slate-900">
            <div
              className="mermaid-diagram inline-block min-w-max"
              dangerouslySetInnerHTML={{ __html: svg }}
            />
          </div>
        </div>
      )}
    </>
  );
});
