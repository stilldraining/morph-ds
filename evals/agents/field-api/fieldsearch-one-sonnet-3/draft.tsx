"use client";

import { Search, X } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { TextField } from "@/components/ui/text-field";
import { Tooltip } from "@/components/ui/tooltip";

export function FileSearch(props: { onSearch: (query: string) => void }) {
  const [query, setQuery] = useState("");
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
        label="Search files"
        hideLabel
        size="sm"
        type="search"
        name="query"
        icon={<Search />}
        placeholder="Search files"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        action={
          query ? (
            <Tooltip content="Clear search">
              <Button variant="ghost" size="xs" icon={<X />} label="Clear search" onClick={() => setQuery("")} />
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
