"use client";

import { Search, X } from "lucide-react";
import { useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function FileSearch({ onSearch }: { onSearch: (query: string) => void }) {
  const [query, setQuery] = useState("");
  const input = useRef<HTMLInputElement>(null);
  return (
    <form
      role="search"
      className="flex gap-related"
      onSubmit={(event) => {
        event.preventDefault();
        onSearch(query);
      }}
    >
      <Input
        ref={input}
        type="search"
        size="sm"
        aria-label="Search files"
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
