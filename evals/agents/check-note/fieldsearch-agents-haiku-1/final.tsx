"use client";

import { Search, X } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function FileSearch({ onSearch }: { onSearch: (query: string) => void }) {
  const [query, setQuery] = useState("");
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
        type="search"
        size="md"
        aria-label="Search files"
        placeholder="Search files"
        icon={<Search />}
        className="w-64"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        action={query ? <Button variant="ghost" size="xs" icon={<X />} label="Clear search" onClick={() => setQuery("")} /> : undefined}
      />
      <Button type="submit" size="md">
        Search
      </Button>
    </form>
  );
}
