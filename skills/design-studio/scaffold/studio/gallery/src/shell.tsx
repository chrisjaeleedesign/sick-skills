/**
 * SPA shell — port of app/layout.tsx without the <html>/<body> wrapper
 * (dark mode toggles a class on document.documentElement instead).
 */
import { useState, useEffect } from "react";
import Link from "next/link";
import { Moon, Sun } from "lucide-react";
import { Agentation } from "agentation";
import { useProjectQuery } from "@/app/lib/hooks";
import { ProjectPicker } from "@/app/components/project-picker";

export function Shell({ children }: { children: React.ReactNode }) {
  const [dark, setDark] = useState(false);
  const { suffix: projectSuffix } = useProjectQuery();

  useEffect(() => {
    if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
      setDark(true);
    }
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  return (
    <>
      <header className="sticky top-0 z-50 flex items-center gap-4 border-b border-border bg-surface-0 px-6 py-3">
        <Link href={`/${projectSuffix}`} className="flex items-center gap-3">
          <div className="h-7 w-7 rounded-lg bg-primary" />
          <span className="text-lg font-semibold text-text-primary">
            Design Studio
          </span>
        </Link>
        <div id="header-toolbar" className="flex flex-1 items-center justify-end gap-2">
          <ProjectPicker />
        </div>
        <button
          onClick={() => setDark(!dark)}
          className="flex h-8 w-8 items-center justify-center rounded-md hover:bg-surface-2 transition-colors"
          aria-label="Toggle theme"
        >
          {dark ? (
            <Sun className="h-4 w-4 text-text-secondary" />
          ) : (
            <Moon className="h-4 w-4 text-text-secondary" />
          )}
        </button>
      </header>
      {children}
      <Agentation endpoint="http://localhost:4747" />
    </>
  );
}
