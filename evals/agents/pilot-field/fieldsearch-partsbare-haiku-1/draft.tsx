"use client";

import * as React from "react";
import { Search, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

/**
 * A search box with a Search button beside it. The clear button empties the box while it
 * holds text. Submitting, by Enter or the button, calls onSearch with the query.
 */
export function FileSearch(props: { onSearch: (query: string) => void }) {
  const { onSearch } = props;
  const [query, setQuery] = React.useState("");
  const inputRef = React.useRef<HTMLInputElement>(null);

  function clear() {
    setQuery("");
    inputRef.current?.focus();
  }

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onSearch(query);
  }

  return (
    <form className="flex items-center gap-related" role="search" onSubmit={submit}>
      <Input
        ref={inputRef}
        type="text"
        aria-label="Search files"
        placeholder="Search files"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        icon={<Search />}
        className="min-w-0 flex-1"
        action={
          query ? <Button variant="ghost" size="xs" label="Clear search" icon={<X />} onClick={clear} /> : undefined
        }
      />
      <Button type="submit" variant="primary" size="md">
        Search
      </Button>
    </form>
  );
}
