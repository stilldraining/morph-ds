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
      className="flex items-end gap-related"
      onSubmit={(event) => {
        event.preventDefault();
        onSearch(query);
      }}
    >
      <TextField
        label="Search files"
        hideLabel
        size="sm"
        type="search"
        name="query"
        icon={<Search />}
        ref={input}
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
                  // The button goes with the text, so focus goes back to the box.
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
