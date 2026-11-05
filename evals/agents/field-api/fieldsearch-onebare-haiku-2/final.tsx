"use client";

import * as React from "react";
import { Search, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { TextField } from "@/components/ui/text-field";

/** A compact search box with a Search button beside it. Submitting, by Enter or the button, calls onSearch with the query. */
export function FileSearch(props: { onSearch: (query: string) => void }) {
  const { onSearch } = props;
  const [query, setQuery] = React.useState("");

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onSearch(query);
  }

  return (
    <form role="search" onSubmit={submit} className="flex gap-related">
      <TextField
        className="flex-1"
        label="Search files"
        hideLabel
        size="md"
        icon={<Search />}
        placeholder="Search files"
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
