"use client";

import * as React from "react";
import { Search, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { TextField } from "@/components/ui/text-field";

/**
 * A search box with a Search button beside it. The box and the button share a control
 * height, so they line up. A clear button appears at the end of the box while it has text.
 */
export function FileSearch(props: { onSearch: (query: string) => void }) {
  const { onSearch } = props;
  const [query, setQuery] = React.useState("");
  const inputRef = React.useRef<HTMLInputElement>(null);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onSearch(query);
  }

  function handleClear() {
    setQuery("");
    inputRef.current?.focus();
  }

  return (
    <form role="search" onSubmit={handleSubmit} className="flex items-start gap-related">
      <TextField
        ref={inputRef}
        label="Search files"
        hideLabel
        placeholder="Search files"
        icon={<Search />}
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        action={
          query ? <Button variant="ghost" size="xs" icon={<X />} label="Clear search" onClick={handleClear} /> : undefined
        }
        className="min-w-0 flex-1"
      />
      <Button type="submit" variant="secondary" size="md">
        Search
      </Button>
    </form>
  );
}
