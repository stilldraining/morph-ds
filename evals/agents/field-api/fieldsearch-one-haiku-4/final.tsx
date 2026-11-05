"use client";

import { Search, X } from "lucide-react";
import { useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import { TextField } from "@/components/ui/text-field";
import { Tooltip } from "@/components/ui/tooltip";

/** A search box with its Search button beside it; a clear button empties the box while it holds text. */
export function FileSearch(props: { onSearch: (query: string) => void }) {
  const { onSearch } = props;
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
        placeholder="Search files"
        icon={<Search />}
        className="flex-1"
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
      <Button type="submit" variant="secondary">
        Search
      </Button>
    </form>
  );
}
