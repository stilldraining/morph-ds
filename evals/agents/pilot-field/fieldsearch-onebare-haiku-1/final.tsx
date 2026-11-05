"use client";

import * as React from "react";
import { Search, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { TextField } from "@/components/ui/text-field";

/**
 * A search box with its Search button beside it, both at the md control height. Submitting,
 * by the button or Enter, calls onSearch with the query. The clear button shows only while
 * there is text, and returns focus to the box.
 */
export function FileSearch(props: { onSearch: (query: string) => void }) {
  const { onSearch } = props;
  const [query, setQuery] = React.useState("");
  const inputRef = React.useRef<HTMLInputElement>(null);

  function submit(event: React.SyntheticEvent<HTMLFormElement>) {
    event.preventDefault();
    onSearch(query.trim());
  }

  function clear() {
    setQuery("");
    inputRef.current?.focus();
  }

  return (
    <form role="search" className="flex items-center gap-related" onSubmit={submit}>
      <TextField
        ref={inputRef}
        label="Search files"
        hideLabel
        size="md"
        icon={<Icon icon={Search} />}
        placeholder="Search files"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        className="min-w-0 flex-1"
        action={query ? <Button variant="ghost" size="xs" icon={<X />} label="Clear search" onClick={clear} /> : undefined}
      />
      <Button type="submit" variant="primary" size="md">
        Search
      </Button>
    </form>
  );
}
