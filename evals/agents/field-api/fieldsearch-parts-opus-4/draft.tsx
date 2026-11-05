"use client";

import { Search, X } from "lucide-react";
import { useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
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
      {/* Its purpose shows from the button beside it, so it's named by aria-label rather than a FieldLabel. */}
      <Input
        ref={input}
        size="sm"
        type="search"
        aria-label="Search files"
        placeholder="Search files"
        icon={<Search />}
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        className="flex-1"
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
                  // The clear button goes once the box is empty, so focus returns to the box.
                  input.current?.focus();
                }}
              />
            </Tooltip>
          ) : undefined
        }
      />
      <Button type="submit" size="sm">
        Search
      </Button>
    </form>
  );
}
