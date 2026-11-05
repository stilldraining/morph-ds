"use client";

import * as React from "react";
import { Search, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

/** A compact search box with its Search button. Submitting, by Enter or the button, calls onSearch. */
export function FileSearch({ onSearch }: { onSearch: (query: string) => void }) {
  const [query, setQuery] = React.useState("");
  const inputRef = React.useRef<HTMLInputElement>(null);

  return (
    <form
      role="search"
      className="flex items-center gap-related"
      onSubmit={(event) => {
        event.preventDefault();
        onSearch(query);
      }}
    >
      <Input
        ref={inputRef}
        size="sm"
        icon={<Search />}
        aria-label="Search files"
        placeholder="Search files"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        action={
          query ? (
            <Button
              variant="ghost"
              size="xs"
              icon={<X />}
              label="Clear"
              onClick={() => {
                setQuery("");
                inputRef.current?.focus();
              }}
            />
          ) : undefined
        }
        className="flex-1"
      />
      <Button type="submit" size="sm">
        Search
      </Button>
    </form>
  );
}
