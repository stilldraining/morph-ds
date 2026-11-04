import type { Side } from "./motion";

/*
 * Placing an overlay against its trigger. Base UI's positioner does the placing; this file
 * reads what the system's overlays need around it: a gap token in pixels for the positioner,
 * and the side an overlay landed on, so its entrance moves from the right direction after a flip.
 */

/** Where an overlay lines up along its trigger: centred (tooltips) or on its start or end edge (menus). */
export type Align = "center" | "start" | "end";

/**
 * A length token in pixels, read from the page: lengthOf("--anchor-gap") is 6. For
 * overlays placed in script (Base UI's positioner), so their offsets stay tokens.
 */
export function lengthOf(token: string) {
  const root = document.documentElement;
  const value = getComputedStyle(root).getPropertyValue(token).trim();
  return parseFloat(value) * (value.endsWith("rem") ? parseFloat(getComputedStyle(root).fontSize) : 1);
}

/** The side a Base UI popup landed on, after any flip. Base UI says it in logical terms for submenus. */
export function sideOf(popup: HTMLElement, fallback: Side): Side {
  const side = popup.getAttribute("data-side");
  const rtl = getComputedStyle(popup).direction === "rtl";
  if (side === "inline-end") return rtl ? "left" : "right";
  if (side === "inline-start") return rtl ? "right" : "left";
  return side === "top" || side === "bottom" || side === "left" || side === "right" ? side : fallback;
}
