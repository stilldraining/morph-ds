"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/cn";

export type MemoryCategory = "user_preference" | "project_fact" | "system_instruction";

export interface MemoryEntry {
  id: string;
  key: string;
  value: string;
  category: MemoryCategory;
  createdAt: Date;
}

export interface MemoryPanelProps extends Omit<React.ComponentProps<"section">, "children"> {
  memories: MemoryEntry[];
  onDeleteMemory: (id: string) => void;
  onEditMemory: (id: string, value: string) => void;
  onClearCategory: (category: MemoryCategory) => void;
  title?: string;
}

type PendingDelete =
  | { kind: "memory"; id: string; key: string }
  | { kind: "category"; category: MemoryCategory; count: number };

const categories: { value: MemoryCategory; label: string; singular: string }[] = [
  { value: "user_preference", label: "User preferences", singular: "user preference" },
  { value: "project_fact", label: "Project facts", singular: "project fact" },
  { value: "system_instruction", label: "System instructions", singular: "system instruction" },
];

const dateFormat = new Intl.DateTimeFormat(undefined, { dateStyle: "medium" });

export function MemoryPanel({
  memories,
  onDeleteMemory,
  onEditMemory,
  onClearCategory,
  title = "Memory",
  className,
  ...props
}: MemoryPanelProps) {
  const [query, setQuery] = React.useState("");
  const [editingId, setEditingId] = React.useState<string | null>(null);
  const [draft, setDraft] = React.useState("");
  const [pending, setPending] = React.useState<PendingDelete | null>(null);

  const baseId = React.useId();
  const headingId = `${baseId}-heading`;
  const searchId = `${baseId}-search`;
  const dialogTitleId = `${baseId}-dialog-title`;
  const dialogDescId = `${baseId}-dialog-desc`;
  const editHintId = `${baseId}-edit-hint`;

  const dialogRef = React.useRef<HTMLDialogElement>(null);
  const searchRef = React.useRef<HTMLInputElement>(null);
  const editorRef = React.useRef<HTMLTextAreaElement>(null);
  const editButtons = React.useRef(new Map<string, HTMLButtonElement>());
  const restoreFocusTo = React.useRef<string | null>(null);

  const needle = query.trim().toLowerCase();
  const matches = needle
    ? memories.filter((m) => m.key.toLowerCase().includes(needle) || m.value.toLowerCase().includes(needle))
    : memories;

  React.useEffect(() => {
    if (pending && !dialogRef.current?.open) dialogRef.current?.showModal();
  }, [pending]);

  React.useEffect(() => {
    if (editingId) {
      editorRef.current?.focus();
    } else if (restoreFocusTo.current) {
      editButtons.current.get(restoreFocusTo.current)?.focus();
      restoreFocusTo.current = null;
    }
  }, [editingId]);

  function startEdit(memory: MemoryEntry) {
    setEditingId(memory.id);
    setDraft(memory.value);
  }

  function finishEdit(memory: MemoryEntry, save: boolean) {
    if (save && draft.trim() && draft !== memory.value) onEditMemory(memory.id, draft.trim());
    restoreFocusTo.current = memory.id;
    setEditingId(null);
  }

  function confirmDelete() {
    if (!pending) return;
    if (pending.kind === "memory") onDeleteMemory(pending.id);
    else onClearCategory(pending.category);
    dialogRef.current?.close();
    // The button that opened the dialog is about to disappear.
    searchRef.current?.focus();
  }

  const pendingCategory = pending?.kind === "category" ? categories.find((c) => c.value === pending.category) : null;

  return (
    <section
      aria-labelledby={headingId}
      className={cn("rounded-lg border border-surface-2 bg-surface-1 text-sm text-foreground-primary", className)}
      {...props}
    >
      <header className="space-y-2 border-b border-surface-2 bg-surface-2 p-3">
        <div className="flex items-baseline justify-between gap-2">
          <h3 id={headingId} className="font-semibold">
            {title}
          </h3>
          <span className="font-mono text-xs text-foreground-secondary">
            {memories.length} saved
          </span>
        </div>
        <label htmlFor={searchId} className="sr-only">
          Search memories
        </label>
        <input
          ref={searchRef}
          id={searchId}
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search memories"
          className="block w-full rounded-md border border-surface-3 bg-surface-2 px-3 py-1.5 text-sm text-foreground-primary placeholder:text-foreground-muted focus-visible:outline-2 focus-visible:outline-interactive-focus"
        />
      </header>

      <p id={editHintId} className="sr-only">
        Press Control or Command plus Enter to save, Escape to cancel.
      </p>

      <div className="divide-y divide-surface-3">
        {categories.map((category) => {
          const all = memories.filter((m) => m.category === category.value);
          const shown = matches.filter((m) => m.category === category.value);
          if (!shown.length) return null;
          const groupHeadingId = `${baseId}-${category.value}`;
          return (
            <section key={category.value} aria-labelledby={groupHeadingId} className="p-3">
              <div className="mb-2 flex items-center justify-between gap-2">
                <h4 id={groupHeadingId} className="text-caption text-foreground-secondary">
                  {category.label} <span className="font-mono">({all.length})</span>
                </h4>
                <button
                  type="button"
                  onClick={() => setPending({ kind: "category", category: category.value, count: all.length })}
                  className="rounded px-1 text-xs font-medium text-danger underline-offset-2 hover:underline focus-visible:outline-2 focus-visible:outline-interactive-focus"
                >
                  Clear all<span className="sr-only"> {category.label.toLowerCase()}</span>
                </button>
              </div>

              <ul className="space-y-2">
                {shown.map((memory) => {
                  const isEditing = editingId === memory.id;
                  const editorId = `${baseId}-edit-${memory.id}`;
                  return (
                    <li key={memory.id} className="rounded-md border border-surface-3 p-2.5">
                      <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                        <p className="font-mono text-xs font-semibold wrap-anywhere">{memory.key}</p>
                        <time
                          dateTime={memory.createdAt.toISOString()}
                          suppressHydrationWarning
                          className="text-xs text-foreground-secondary"
                        >
                          Saved {dateFormat.format(memory.createdAt)}
                        </time>
                      </div>

                      {isEditing ? (
                        <form
                          className="mt-2 space-y-2"
                          onSubmit={(event) => {
                            event.preventDefault();
                            finishEdit(memory, true);
                          }}
                        >
                          <label htmlFor={editorId} className="sr-only">
                            Value for {memory.key}
                          </label>
                          <textarea
                            ref={editorRef}
                            id={editorId}
                            value={draft}
                            rows={3}
                            aria-describedby={editHintId}
                            onChange={(event) => setDraft(event.target.value)}
                            onKeyDown={(event) => {
                              if (event.key === "Escape") {
                                event.preventDefault();
                                finishEdit(memory, false);
                              } else if (event.key === "Enter" && (event.metaKey || event.ctrlKey)) {
                                event.preventDefault();
                                finishEdit(memory, true);
                              }
                            }}
                            className="block w-full rounded-md border border-surface-3 bg-surface-2 p-2 text-sm text-foreground-primary focus-visible:outline-2 focus-visible:outline-interactive-focus"
                          />
                          <div className="flex gap-2">
                            <Button type="submit" size="sm" disabled={!draft.trim()}>
                              Save
                            </Button>
                            <Button size="sm" variant="ghost" onClick={() => finishEdit(memory, false)}>
                              Cancel
                            </Button>
                          </div>
                        </form>
                      ) : (
                        <>
                          <p className="mt-1 whitespace-pre-wrap wrap-anywhere">{memory.value}</p>
                          <div className="mt-2 flex gap-3">
                            <button
                              ref={(el) => {
                                if (el) editButtons.current.set(memory.id, el);
                                else editButtons.current.delete(memory.id);
                              }}
                              type="button"
                              onClick={() => startEdit(memory)}
                              className="rounded px-1 text-xs font-medium underline-offset-2 hover:underline focus-visible:outline-2 focus-visible:outline-interactive-focus"
                            >
                              Edit<span className="sr-only"> {memory.key}</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => setPending({ kind: "memory", id: memory.id, key: memory.key })}
                              className="rounded px-1 text-xs font-medium text-danger underline-offset-2 hover:underline focus-visible:outline-2 focus-visible:outline-interactive-focus"
                            >
                              Delete<span className="sr-only"> {memory.key}</span>
                            </button>
                          </div>
                        </>
                      )}
                    </li>
                  );
                })}
              </ul>
            </section>
          );
        })}
      </div>

      {!matches.length && (
        <p className="p-6 text-center text-foreground-secondary">
          {memories.length ? `No memories match “${query.trim()}”.` : "No memories saved yet."}
        </p>
      )}

      <p role="status" className="sr-only">
        {needle ? `${matches.length} of ${memories.length} memories match` : ""}
      </p>

      <dialog
        ref={dialogRef}
        aria-labelledby={dialogTitleId}
        aria-describedby={dialogDescId}
        onClose={() => setPending(null)}
        onClick={(event) => {
          // Clicks on the backdrop land on the <dialog> itself.
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
        className="m-auto w-[calc(100%-2rem)] max-w-sm rounded-lg border border-surface-4 bg-surface-3 p-0 text-foreground-primary backdrop:bg-surface-0/70 backdrop:backdrop-blur-sm"
      >
        <div className="space-y-2 p-5">
          <h3 id={dialogTitleId} className="font-semibold">
            {pending?.kind === "category" ? `Clear ${pendingCategory?.label.toLowerCase()}?` : "Delete memory?"}
          </h3>
          <p id={dialogDescId} className="text-sm text-foreground-secondary">
            {pending?.kind === "memory" && (
              <>
                <span className="font-mono font-semibold text-foreground-primary">{pending.key}</span> will be removed. The agent
                won&apos;t recall it in future sessions.
              </>
            )}
            {pending?.kind === "category" &&
              `All ${pending.count} ${pendingCategory?.singular}${pending.count === 1 ? "" : "s"} will be removed${
                needle ? ", including any hidden by your search" : ""
              }. This can't be undone.`}
          </p>
          <div className="flex justify-end gap-2 pt-3">
            {/* Controls inside a level-3 dialog step up to level 4, so they stay lighter than the dialog. */}
            <Button
              variant="ghost"
              size="sm"
              onClick={() => dialogRef.current?.close()}
              className="hover:bg-surface-4 active:bg-surface-4"
            >
              Cancel
            </Button>
            <Button variant="destructive" size="sm" onClick={confirmDelete}>
              {pending?.kind === "category" ? "Clear all" : "Delete"}
            </Button>
          </div>
        </div>
      </dialog>
    </section>
  );
}
