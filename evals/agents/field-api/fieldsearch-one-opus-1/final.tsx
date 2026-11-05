"use client";

import { Search, X } from "lucide-react";
import { useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import { TextField } from "@/components/ui/text-field";
import { Tooltip } from "@/components/ui/tooltip";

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
      {/* The field and the button share size sm, so they're the same height. */}
      <TextField
        ref={input}
        label="Search files"
        hideLabel
        size="sm"
        icon={<Search />}
        name="query"
        enterKeyHint="search"
        autoComplete="off"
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
                  // Focus returns to the box, since the clear button is gone.
                  input.current?.focus();
                }}
              />
            </Tooltip>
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
