"use client";

import * as React from "react";
import { Search, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { TextField } from "@/components/ui/text-field";

/** A compact search box with a Search button beside it. Submitting calls onSearch with the query. */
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
        className="flex-1"
        label="Search files"
        hideLabel
        type="text"
        placeholder="Search files"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        icon={<Search />}
        action={
          query ? <Button variant="ghost" size="xs" icon={<X />} label="Clear search" onClick={handleClear} /> : undefined
        }
      />
      <Button type="submit" variant="primary" size="md">
        Search
      </Button>
    </form>
  );
}
