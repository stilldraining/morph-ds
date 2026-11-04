"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";

export function NewsletterForm({ onSubscribe }: { onSubscribe: (email: string) => Promise<void> }) {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [failed, setFailed] = useState(false);

  return (
    <form
      onSubmit={async (event) => {
        event.preventDefault();
        if (loading) return;
        setLoading(true);
        setFailed(false);
        try {
          await onSubscribe(email);
        } catch {
          setFailed(true);
        } finally {
          setLoading(false);
        }
      }}
      className="flex flex-col gap-group max-w-form"
    >
      <label className="flex flex-col gap-related text-label-md text-fg-default">
        Email
        <input
          type="email"
          name="email"
          required
          autoComplete="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          aria-invalid={failed || undefined}
          className="h-control-md rounded-control border border-line-default bg-surface-recess px-3 text-body-md text-fg-default placeholder:text-fg-tertiary focus-ring"
        />
      </label>
      {failed && (
        <p role="alert" className="text-body-sm text-fg-danger">
          Couldn't subscribe. Please try again.
        </p>
      )}
      <div className="flex justify-end">
        <Button type="submit" variant="primary" loading={loading}>
          Subscribe
        </Button>
      </div>
    </form>
  );
}
