"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
  return () => observer.disconnect();
}

const getIsDark = () => document.documentElement.classList.contains("dark");

export function ThemeToggle() {
  // null on the server: the theme is only known once the inline script has run.
  const isDark = React.useSyncExternalStore(subscribe, getIsDark, () => null);

  function toggle() {
    const next = !getIsDark();
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("theme", next ? "dark" : "light");
    } catch {}
  }

  return (
    <Button
      variant="secondary"
      size="sm"
      onClick={toggle}
      aria-pressed={isDark ?? undefined}
      className="aria-pressed:bg-action aria-pressed:text-action-fg aria-pressed:hover:bg-action-hover"
    >
      Dark mode
    </Button>
  );
}
