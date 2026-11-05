"use client";

import * as React from "react";
import { Search, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { TextField } from "@/components/ui/text-field";

/** A compact search box with its Search button. Submitting passes the query to onSearch. */
export function FileSearch(props: { onSearch: (query: string) => void }) {
  const { onSearch } = props;
  const [query, setQuery] = React.useState("");
  const inputRef = React.useRef<HTMLInputElement>(null);

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onSearch(query);
  }

  // Clearing keeps the caret in the box, ready for a new query.
  function clear() {
    setQuery("");
    inputRef.current?.focus();
  }

  return (
    <form role="search" onSubmit={submit} className="flex items-center gap-related">
      <TextField
        ref={inputRef}
        label="Search files"
        hideLabel
        className="min-w-0 flex-1"
        icon={<Search />}
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        action={query ? <Button variant="ghost" size="xs" icon={<X />} label="Clear search" onClick={clear} /> : undefined}
      />
      <Button type="submit" variant="primary" size="md">
        Search
      </Button>
    </form>
  );
}
