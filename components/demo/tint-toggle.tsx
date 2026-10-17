"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";

const TINT = "blue-tint";

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
}

const getIsTinted = () => document.documentElement.dataset.theme === TINT;

/** Switches the surface scale between neutral gray and the blue-tinted variant. */
export function TintToggle() {
  // null on the server: the tint is only known once the inline script has run.
  const isTinted = React.useSyncExternalStore(subscribe, getIsTinted, () => null);

  function toggle() {
    const next = !getIsTinted();
    if (next) document.documentElement.dataset.theme = TINT;
    else delete document.documentElement.dataset.theme;
    try {
      localStorage.setItem("surface-tint", next ? TINT : "neutral");
    } catch {}
  }

  return (
    <Button
      variant="secondary"
      size="sm"
      onClick={toggle}
      aria-pressed={isTinted ?? undefined}
      className="aria-pressed:bg-action aria-pressed:text-action-fg aria-pressed:hover:bg-action-hover"
    >
      Blue tint
    </Button>
  );
}
