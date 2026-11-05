"use client";

import { useRef, useState } from "react";
import { Search, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function FileSearch({ onSearch }: { onSearch: (query: string) => void }) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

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
        enterKeyHint="search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        className="flex-1"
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
