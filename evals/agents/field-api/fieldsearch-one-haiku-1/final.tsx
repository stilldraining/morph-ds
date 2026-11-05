"use client";

import { Search, X } from "lucide-react";
import { useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import { TextField } from "@/components/ui/text-field";
import { Tooltip } from "@/components/ui/tooltip";

/** A compact search box for files, with a Search button beside it. Submitting calls onSearch with the query. */
export function FileSearch({ onSearch }: { onSearch: (query: string) => void }) {
  const [query, setQuery] = useState("");
  const input = useRef<HTMLInputElement>(null);

  return (
    <form
      role="search"
      className="flex items-center gap-related"
      onSubmit={(event) => {
        event.preventDefault();
        onSearch(query);
      }}
    >
      <TextField
        ref={input}
        label="Search files"
        hideLabel
        size="sm"
        icon={<Search />}
        placeholder="Search files"
        className="min-w-0 flex-1"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        action={
          query ? (
            <Tooltip content="Clear search">
              <Button
                variant="ghost"
                size="xs"
                icon={<X />}
                label="Clear search"
                onClick={() => {
                  setQuery("");
                  input.current?.focus();
                }}
              />
            </Tooltip>
          ) : undefined
        }
      />
      <Button type="submit" variant="primary" size="sm">
        Search
      </Button>
    </form>
  );
}
