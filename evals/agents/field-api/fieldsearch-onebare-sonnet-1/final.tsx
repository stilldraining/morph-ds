"use client";

import * as React from "react";
import { Search, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { TextField } from "@/components/ui/text-field";

export function FileSearch(props: { onSearch: (query: string) => void }) {
  const [query, setQuery] = React.useState("");
  const inputRef = React.useRef<HTMLInputElement>(null);

  return (
    <form
      role="search"
      className="flex items-center gap-related"
      onSubmit={(event) => {
        event.preventDefault();
        props.onSearch(query);
      }}
    >
      <TextField
        ref={inputRef}
        className="flex-1"
        size="sm"
        label="Search files"
        hideLabel
        type="search"
        placeholder="Search files"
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
      />
      <Button type="submit" size="sm">
        Search
      </Button>
    </form>
  );
}
