"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/cn";

export interface PromptVariable {
  key: string;
  label: string;
  defaultValue?: string;
}

export interface PromptTemplateDraft {
  templateId?: string;
  /** The raw template, with `{{key}}` placeholders intact. */
  template: string;
  values: Record<string, string>;
}

export interface PromptComposerProps extends Omit<React.ComponentProps<"form">, "children" | "onSubmit"> {
  templateId?: string;
  initialValue?: string;
  /** Declared variables. Any other `{{key}}` in the template also gets a field. */
  variables?: PromptVariable[];
  /** Receives the prompt with every variable substituted. */
  onSubmit: (finalPrompt: string) => void;
  onSaveTemplate?: (draft: PromptTemplateDraft) => void;
  label?: string;
}

const VARIABLE_PATTERN = /\{\{\s*([A-Za-z_][\w.-]*)\s*\}\}/g;

function findKeys(template: string) {
  return [...new Set(Array.from(template.matchAll(VARIABLE_PATTERN), (m) => m[1]))];
}

function substitute(template: string, values: Record<string, string>) {
  return template.replace(VARIABLE_PATTERN, (match, key: string) => (values[key]?.trim() ? values[key] : match));
}

export function PromptComposer({
  templateId,
  initialValue = "",
  variables = [],
  onSubmit,
  onSaveTemplate,
  label = "Prompt template",
  className,
  ...props
}: PromptComposerProps) {
  const [template, setTemplate] = React.useState(initialValue);
  const [values, setValues] = React.useState<Record<string, string>>(() =>
    Object.fromEntries(variables.map((v) => [v.key, v.defaultValue ?? ""]))
  );
  const [error, setError] = React.useState<string | null>(null);
  const [status, setStatus] = React.useState("");
  const formRef = React.useRef<HTMLFormElement>(null);

  const baseId = React.useId();
  const templateFieldId = `${baseId}-template`;
  const hintId = `${baseId}-hint`;
  const errorId = `${baseId}-error`;
  const fieldId = (key: string) => `${baseId}-var-${key}`;

  const usedKeys = findKeys(template);
  const declared = new Set(variables.map((v) => v.key));
  const fields: PromptVariable[] = [
    ...variables,
    ...usedKeys.filter((key) => !declared.has(key)).map((key) => ({ key, label: key })),
  ];
  const missing = usedKeys.filter((key) => !values[key]?.trim());
  const finalPrompt = substitute(template, values);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!template.trim()) {
      setError("Write a prompt first.");
      document.getElementById(templateFieldId)?.focus();
      return;
    }
    if (missing.length) {
      setError(`Fill in ${missing.length === 1 ? "1 variable" : `${missing.length} variables`}: ${missing.join(", ")}.`);
      document.getElementById(fieldId(missing[0]))?.focus();
      return;
    }
    setError(null);
    setStatus("Prompt submitted");
    onSubmit(finalPrompt);
  }

  function handleShortcut(event: React.KeyboardEvent) {
    if (event.key === "Enter" && (event.metaKey || event.ctrlKey)) {
      event.preventDefault();
      formRef.current?.requestSubmit();
    }
  }

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      noValidate
      className={cn("space-y-4 rounded-lg border border-line bg-surface p-4 text-sm text-fg", className)}
      {...props}
    >
      <div className="space-y-1.5">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <label htmlFor={templateFieldId} className="font-semibold">
            {label}
          </label>
          {templateId && <span className="font-mono text-xs text-fg-muted">{templateId}</span>}
        </div>
        <textarea
          id={templateFieldId}
          value={template}
          onChange={(event) => setTemplate(event.target.value)}
          onKeyDown={handleShortcut}
          rows={5}
          aria-describedby={hintId}
          aria-keyshortcuts="Control+Enter Meta+Enter"
          aria-invalid={(error !== null && !template.trim()) || undefined}
          className="block w-full rounded-md border border-line bg-surface p-2.5 font-mono text-sm text-fg placeholder:text-fg-muted focus-visible:outline-2 focus-visible:outline-ring"
          placeholder="Summarize {{file}} for {{audience}}"
        />
        <p id={hintId} className="text-xs text-fg-muted">
          Insert variables with <code className="rounded bg-code-bg px-1 font-mono">{"{{name}}"}</code>. Press{" "}
          <kbd className="rounded border border-line px-1 font-mono">Ctrl</kbd>+
          <kbd className="rounded border border-line px-1 font-mono">Enter</kbd> (
          <kbd className="rounded border border-line px-1 font-mono">⌘</kbd>+
          <kbd className="rounded border border-line px-1 font-mono">Enter</kbd> on Mac) to submit.
        </p>
      </div>

      {fields.length > 0 && (
        <fieldset className="space-y-2">
          <legend className="mb-1 text-caption text-fg-muted">Variables</legend>
          <div className="grid gap-3 sm:grid-cols-2">
            {fields.map((field) => {
              const isUsed = usedKeys.includes(field.key);
              const isInvalid = error !== null && missing.includes(field.key);
              return (
                <div key={field.key} className="space-y-1">
                  <label htmlFor={fieldId(field.key)} className="flex flex-wrap items-baseline gap-x-2 text-xs font-medium">
                    {field.label}
                    <code className="font-mono font-normal text-fg-muted">{`{{${field.key}}}`}</code>
                    {!isUsed && <span className="font-normal text-fg-muted">(not in template)</span>}
                  </label>
                  <input
                    id={fieldId(field.key)}
                    value={values[field.key] ?? ""}
                    onChange={(event) => setValues((prev) => ({ ...prev, [field.key]: event.target.value }))}
                    onKeyDown={handleShortcut}
                    aria-invalid={isInvalid || undefined}
                    aria-describedby={isInvalid ? errorId : undefined}
                    className="block w-full rounded-md border border-line bg-surface px-2.5 py-1.5 text-sm text-fg aria-invalid:border-danger aria-invalid:ring-1 aria-invalid:ring-danger focus-visible:outline-2 focus-visible:outline-ring"
                  />
                </div>
              );
            })}
          </div>
        </fieldset>
      )}

      <div className="space-y-1">
        <p className="text-caption text-fg-muted">Preview</p>
        <pre className="max-h-48 overflow-auto rounded bg-code-bg p-2.5 font-mono text-xs whitespace-pre-wrap wrap-anywhere">
          {finalPrompt || <span className="text-fg-muted">Nothing to preview yet.</span>}
        </pre>
      </div>

      {error && (
        <p id={errorId} role="alert" className="rounded bg-danger-soft p-2 text-xs text-danger">
          <span aria-hidden="true">✕ </span>
          {error}
        </p>
      )}

      <div className="flex flex-wrap justify-end gap-2">
        {onSaveTemplate && (
          <Button
            variant="secondary"
            size="sm"
            onClick={() => {
              onSaveTemplate({ templateId, template, values });
              setStatus("Template saved");
            }}
          >
            Save template
          </Button>
        )}
        <Button type="submit" size="sm">
          Submit prompt
        </Button>
      </div>

      <p role="status" className="sr-only">
        {status}
      </p>
    </form>
  );
}
