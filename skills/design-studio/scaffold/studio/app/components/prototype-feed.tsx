"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { Loader2, Plus, X } from "lucide-react";
import { apiFetch, apiPost } from "../lib/api";
import type { Entry } from "../lib/types";

interface FeedEntry extends Entry {
  latest_revision_body?: string;
}

interface FeedFamily {
  slug: string;
  name: string;
}

function entryVersion(entry: FeedEntry): number | undefined {
  const prototype = entry.source_meta?.prototype;
  if (!prototype || typeof prototype !== "object") return undefined;
  const version = (prototype as Record<string, unknown>).version;
  return typeof version === "number" ? version : undefined;
}

function entryType(entry: FeedEntry): string {
  const type = entry.source_meta?.feed_type;
  return typeof type === "string" ? type : entry.kind;
}

export function PrototypeFeed({ families, project, version, onClose, fixed = false }: {
  families: FeedFamily[];
  project: string;
  version?: number;
  onClose?: () => void;
  fixed?: boolean;
}) {
  const [entries, setEntries] = useState<FeedEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [value, setValue] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const familyKey = useMemo(() => families.map((family) => family.slug).join(","), [families]);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const results = families.length === 0
        ? [await apiFetch<FeedEntry[]>(`/api/entries?project=${encodeURIComponent(project)}&limit=100`)]
        : await Promise.all(families.map((family) =>
          apiFetch<FeedEntry[]>(`/api/entries?family=${encodeURIComponent(family.slug)}&project=${encodeURIComponent(project)}&limit=100`),
        ));
      const seen = new Set<string>();
      setEntries(results.flat()
        .filter((entry) => {
          if (seen.has(entry.id)) return false;
          seen.add(entry.id);
          return true;
        })
        .sort((a, b) => b.created_at.localeCompare(a.created_at)));
    } finally {
      setLoading(false);
    }
  }, [familyKey, project]);

  useEffect(() => { void load(); }, [load]);

  async function addNote(event: React.FormEvent) {
    event.preventDefault();
    const body = value.trim();
    const family = families[0];
    if (!body || !family || submitting) return;
    setSubmitting(true);
    try {
      await apiPost(`/api/entries?project=${encodeURIComponent(project)}`, {
        action: "create-entry",
        entry: {
          kind: "observation",
          source_type: "conversation",
          body,
          family: family.slug,
          project,
          tags: [],
          source_meta: {
            feed_type: "feedback",
            source: "studio",
            prototype: { family: family.slug, ...(version ? { version } : {}) },
          },
        },
      });
      setValue("");
      await load();
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <aside className={`${fixed ? "fixed right-0 top-0 z-40 h-full w-96 pt-12 shadow-xl" : "h-full w-80"} flex flex-col border-l border-border bg-surface-0`}>
      <div className="flex items-center gap-2 border-b border-border px-4 py-3">
        <div className="min-w-0 flex-1">
          <h2 className="text-sm font-medium text-text-primary">Design feed</h2>
          <p className="truncate text-[11px] text-text-tertiary">{families.length > 0 ? families.map((family) => family.name).join(", ") : "All activity"}{version ? ` · v${version}` : ""}</p>
        </div>
        {onClose && <button onClick={onClose} className="rounded p-1 text-text-tertiary hover:bg-surface-2 hover:text-text-secondary" aria-label="Close design feed"><X className="h-4 w-4" /></button>}
      </div>
      <div className="flex-1 space-y-3 overflow-y-auto px-4 py-3">
        {loading ? <div className="flex justify-center py-8"><Loader2 className="h-5 w-5 animate-spin text-text-tertiary" /></div>
          : entries.length === 0 ? <p className="py-8 text-center text-xs text-text-tertiary">No feedback or decisions yet.</p>
          : entries.map((entry) => {
            const linkedVersion = entryVersion(entry);
            return <article key={entry.id} className="border-l-2 border-border pl-3">
              <div className="mb-1 flex items-center gap-2 text-[10px] uppercase tracking-wide text-text-tertiary">
                <span>{entryType(entry)}</span>{linkedVersion && <span>v{linkedVersion}</span>}
                <time className="ml-auto normal-case tracking-normal">{new Date(entry.created_at).toLocaleDateString()}</time>
              </div>
              <p className="whitespace-pre-wrap text-xs leading-relaxed text-text-secondary">{entry.latest_revision_body ?? "(no content)"}</p>
            </article>;
          })}
      </div>
      {families.length === 1 && (
        <form onSubmit={addNote} className="flex gap-2 border-t border-border py-3 pl-4 pr-16">
          <input value={value} onChange={(event) => setValue(event.target.value)} placeholder="Add feedback…" className="min-w-0 flex-1 rounded border border-border bg-surface-2 px-2.5 py-1.5 text-xs text-text-primary outline-none placeholder:text-text-tertiary focus:ring-1 focus:ring-primary" />
          <button type="submit" disabled={!value.trim() || submitting} className="rounded bg-primary px-2.5 py-1.5 text-white disabled:opacity-40" aria-label="Add feedback">{submitting ? <Loader2 className="h-3 w-3 animate-spin" /> : <Plus className="h-3 w-3" />}</button>
        </form>
      )}
    </aside>
  );
}
