"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/cn";

export interface ChatComposerProps extends Omit<React.ComponentProps<"form">, "children" | "onSubmit"> {
  onSubmit: (message: string, attachments: File[]) => void;
  /** While true, sending is paused and the send button becomes a stop button. */
  isStreaming?: boolean;
  onStopStreaming?: () => void;
  placeholder?: string;
  /** Forwarded to the file input, e.g. "image/*,.pdf". */
  accept?: string;
  label?: string;
}

const fileKey = (file: File) => `${file.name}:${file.size}:${file.lastModified}`;

function formatSize(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

const hasFiles = (event: React.DragEvent) => event.dataTransfer.types.includes("Files");

export function ChatComposer({
  onSubmit,
  isStreaming = false,
  onStopStreaming,
  placeholder = "Message the agent…",
  accept,
  label = "Message",
  className,
  ...props
}: ChatComposerProps) {
  const [message, setMessage] = React.useState("");
  const [attachments, setAttachments] = React.useState<File[]>([]);
  const [isDragging, setIsDragging] = React.useState(false);
  const [status, setStatus] = React.useState("");
  const formRef = React.useRef<HTMLFormElement>(null);
  const textareaRef = React.useRef<HTMLTextAreaElement>(null);
  const fileInputRef = React.useRef<HTMLInputElement>(null);
  // dragenter/dragleave fire for every child; count them to know when the pointer really left.
  const dragDepth = React.useRef(0);

  const baseId = React.useId();
  const fieldId = `${baseId}-message`;
  const hintId = `${baseId}-hint`;

  const canSend = !isStreaming && (message.trim().length > 0 || attachments.length > 0);

  function addFiles(list: FileList | null) {
    const incoming = Array.from(list ?? []);
    if (!incoming.length) return;
    setAttachments((prev) => {
      const seen = new Set(prev.map(fileKey));
      return [...prev, ...incoming.filter((f) => !seen.has(fileKey(f)))];
    });
    setStatus(incoming.length === 1 ? `Attached ${incoming[0].name}` : `Attached ${incoming.length} files`);
  }

  function removeFile(file: File) {
    setAttachments((prev) => prev.filter((f) => fileKey(f) !== fileKey(file)));
    setStatus(`Removed ${file.name}`);
    textareaRef.current?.focus();
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!canSend) return;
    onSubmit(message.trim(), attachments);
    setMessage("");
    setAttachments([]);
    setStatus("Message sent");
    textareaRef.current?.focus();
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLTextAreaElement>) {
    // Don't send while an IME is composing; Enter there confirms the composition.
    if (event.key === "Enter" && !event.shiftKey && !event.nativeEvent.isComposing) {
      event.preventDefault();
      formRef.current?.requestSubmit();
    }
  }

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      data-dragging={isDragging || undefined}
      onDragEnter={(event) => {
        if (!hasFiles(event)) return;
        event.preventDefault();
        dragDepth.current++;
        setIsDragging(true);
      }}
      onDragOver={(event) => {
        if (!hasFiles(event)) return;
        event.preventDefault();
        event.dataTransfer.dropEffect = "copy";
      }}
      onDragLeave={(event) => {
        if (!hasFiles(event)) return;
        dragDepth.current = Math.max(dragDepth.current - 1, 0);
        if (dragDepth.current === 0) setIsDragging(false);
      }}
      onDrop={(event) => {
        if (!hasFiles(event)) return;
        event.preventDefault();
        dragDepth.current = 0;
        setIsDragging(false);
        addFiles(event.dataTransfer.files);
      }}
      className={cn(
        "relative rounded-lg border border-surface-2 bg-surface-1 text-sm text-foreground-primary transition-elevation",
        isDragging && "border-dashed border-action bg-surface-2",
        className
      )}
      {...props}
    >
      {attachments.length > 0 && (
        <ul aria-label="Attachments" className="flex flex-wrap gap-2 px-3 pt-3">
          {attachments.map((file) => (
            <li
              key={fileKey(file)}
              className="flex max-w-full items-center gap-1.5 rounded-md bg-surface-2 py-1 pr-1 pl-2 text-xs"
            >
              <span className="min-w-0 truncate font-medium">{file.name}</span>
              <span className="shrink-0 text-foreground-secondary">{formatSize(file.size)}</span>
              <button
                type="button"
                onClick={() => removeFile(file)}
                aria-label={`Remove ${file.name}`}
                className="flex size-6 shrink-0 items-center justify-center rounded transition-elevation hover:bg-surface-3 active:bg-surface-4 focus-visible:outline-2 focus-visible:outline-interactive-focus"
              >
                <span aria-hidden="true">✕</span>
              </button>
            </li>
          ))}
        </ul>
      )}

      <label htmlFor={fieldId} className="sr-only">
        {label}
      </label>
      <textarea
        ref={textareaRef}
        id={fieldId}
        value={message}
        onChange={(event) => setMessage(event.target.value)}
        onKeyDown={handleKeyDown}
        placeholder={placeholder}
        rows={1}
        aria-describedby={hintId}
        aria-keyshortcuts="Enter Shift+Enter"
        className="block max-h-48 min-h-11 w-full resize-none rounded-lg bg-transparent px-3 py-2.5 text-body text-foreground-primary field-sizing-content placeholder:text-foreground-muted focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-interactive-focus"
      />

      <div className="flex items-center justify-between gap-2 px-2 pb-2">
        <div className="flex min-w-0 items-center gap-2">
          <input
            ref={fileInputRef}
            type="file"
            multiple
            accept={accept}
            hidden
            onChange={(event) => {
              addFiles(event.target.files);
              // Let the same file be picked again after it's removed.
              event.target.value = "";
            }}
          />
          <Button size="sm" variant="ghost" onClick={() => fileInputRef.current?.click()}>
            <span aria-hidden="true">+</span>
            Attach<span className="sr-only"> files</span>
          </Button>
          <p id={hintId} className="sr-only text-xs text-foreground-secondary sm:not-sr-only sm:truncate">
            Enter to send, Shift+Enter for a new line. Drop files to attach.
          </p>
        </div>

        {isStreaming && onStopStreaming ? (
          <Button size="sm" variant="secondary" onClick={onStopStreaming}>
            <span aria-hidden="true" className="size-2.5 rounded-xs bg-current" />
            Stop<span className="sr-only"> generating</span>
          </Button>
        ) : (
          <Button type="submit" size="sm" disabled={!canSend}>
            Send
          </Button>
        )}
      </div>

      {isDragging && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center rounded-lg bg-surface-2/90 font-medium"
        >
          Drop files to attach
        </div>
      )}

      <p role="status" className="sr-only">
        {status}
      </p>
    </form>
  );
}
