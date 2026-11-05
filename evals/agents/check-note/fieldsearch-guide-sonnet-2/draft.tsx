"use client";

import * as React from "react";
import { Search, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

/** A compact search box with a Search button beside it. Submitting, by the button or Enter, calls onSearch with what's typed. */
export function FileSearch({ onSearch }: { onSearch: (query: string) => void }) {
  const [query, setQuery] = React.useState("");
  const input = React.useRef<HTMLInputElement | null>(null);

  return (
    <form
      role="search"
      className="flex items-center gap-2"
      onSubmit={(event) => {
        event.preventDefault();
        onSearch(query);
      }}
    >
      <Input
        ref={input}
        size="sm"
        type="text"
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
                input.current?.focus();
              }}
            />
          ) : undefined
        }
      />
      <Button type="submit" size="sm">
        Search
      </Button>
    </form>
  );
}
