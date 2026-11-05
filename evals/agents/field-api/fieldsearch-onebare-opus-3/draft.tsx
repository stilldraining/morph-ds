"use client";

import * as React from "react";
import { Search, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { TextField } from "@/components/ui/text-field";

/** A compact search box with its Search button. Submitting calls onSearch with what's typed. */
export function FileSearch({ onSearch }: { onSearch: (query: string) => void }) {
  const [query, setQuery] = React.useState("");
  const inputRef = React.useRef<HTMLInputElement>(null);

  return (
    <form
      role="search"
      className="flex items-end gap-related"
      onSubmit={(event) => {
        event.preventDefault();
        onSearch(query);
      }}
    >
      <TextField
        ref={inputRef}
        label="Search files"
        hideLabel
        size="sm"
        type="search"
        icon={<Search />}
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        action={
          query ? (
            <Button
              variant="ghost"
              size="xs"
              icon={<X />}
              label="Clear search"
              onClick={() => {
                setQuery("");
                inputRef.current?.focus();
              }}
            />
          ) : undefined
        }
        className="min-w-0 flex-1"
      />
      <Button type="submit" size="sm">
        Search
      </Button>
    </form>
  );
}
