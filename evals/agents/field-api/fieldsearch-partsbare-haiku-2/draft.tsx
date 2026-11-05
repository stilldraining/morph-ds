"use client";

import * as React from "react";
import { Search, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Input } from "@/components/ui/input";

/** A search box with a Search button beside it. Submitting, by Enter or the button, calls onSearch with the query. */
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
    <form role="search" onSubmit={handleSubmit} className="flex items-center gap-related">
      <Input
        ref={inputRef}
        type="search"
        aria-label="Search files"
        placeholder="Search files"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        icon={<Icon icon={Search} />}
        action={query ? <Button variant="ghost" size="xs" icon={X} label="Clear search" onClick={handleClear} /> : undefined}
        className="flex-1"
      />
      <Button type="submit" icon={<Icon icon={Search} />}>
        Search
      </Button>
    </form>
  );
}
