"use client";

import * as React from "react";
import { Search, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

/** A search box with a Search button beside it. Submitting calls onSearch with the query as typed. */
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
    <form role="search" className="flex items-center gap-group" onSubmit={submit}>
      <Input
        ref={inputRef}
        type="search"
        size="md"
        aria-label="Search files"
        placeholder="Search files"
        className="w-72"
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
