import type { Side } from "./motion";

/*
 * Placing an overlay against its trigger. CSS anchor positioning does the work
 * (the anchor-top, -right, -bottom and -left utilities in app/globals.css); this
 * file names the trigger, places the overlay itself in browsers without anchor
 * positioning, and reports which side the overlay ended up on, so its entrance
 * can move from the right direction after a flip.
 */

const opposite: Record<Side, Side> = { top: "bottom", bottom: "top", left: "right", right: "left" };

/** True where the browser places overlays by CSS anchor positioning. */
export const anchorSupported = () => typeof CSS !== "undefined" && CSS.supports("anchor-name", "--a");

/** Makes `trigger` the anchor an overlay is placed against. `name` is a dashed ident: "--tooltip-r1". */
export function setAnchor(trigger: HTMLElement, overlay: HTMLElement, name: string) {
  trigger.style.setProperty("anchor-name", name);
  overlay.style.setProperty("position-anchor", name);
}

/** The gap the anchor utility set as the overlay's margin on its trigger's side (--anchor-gap). */
const gap = (el: Element) => {
  const style = getComputedStyle(el);
  return Math.max(...[style.marginTop, style.marginRight, style.marginBottom, style.marginLeft].map((m) => parseFloat(m) || 0));
};

/**
 * For browsers without anchor positioning: places a shown overlay on `side` of its
 * trigger, centred, flipping when that side has no room and keeping it on screen.
 * Call it after showPopover(), and again if the page scrolls while it is open.
 */
export function placeFallback(trigger: HTMLElement, overlay: HTMLElement, side: Side): Side {
  const t = trigger.getBoundingClientRect();
  overlay.style.margin = "";
  const space = gap(overlay);
  overlay.style.margin = "0";
  const o = overlay.getBoundingClientRect();
  const vw = document.documentElement.clientWidth;
  const vh = document.documentElement.clientHeight;
  const room: Record<Side, number> = { top: t.top, bottom: vh - t.bottom, left: t.left, right: vw - t.right };
  const need = side === "top" || side === "bottom" ? o.height + space : o.width + space;
  const placed = room[side] < need && room[opposite[side]] > room[side] ? opposite[side] : side;

  const clamp = (value: number, size: number, max: number) => Math.min(Math.max(value, 0), Math.max(max - size, 0));
  let left: number;
  let top: number;
  if (placed === "top" || placed === "bottom") {
    left = clamp(t.left + t.width / 2 - o.width / 2, o.width, vw);
    top = placed === "top" ? t.top - space - o.height : t.bottom + space;
  } else {
    top = clamp(t.top + t.height / 2 - o.height / 2, o.height, vh);
    left = placed === "left" ? t.left - space - o.width : t.right + space;
  }
  Object.assign(overlay.style, { inset: "auto", left: `${left}px`, top: `${top}px` });
  return placed;
}

/** Which side of its trigger a shown overlay is on, after any flip. */
export function sideOf(trigger: HTMLElement, overlay: HTMLElement, asked: Side): Side {
  const t = trigger.getBoundingClientRect();
  const o = overlay.getBoundingClientRect();
  const on: Record<Side, boolean> = {
    top: o.bottom <= t.top + 1,
    bottom: o.top >= t.bottom - 1,
    left: o.right <= t.left + 1,
    right: o.left >= t.right - 1,
  };
  return on[asked] ? asked : on[opposite[asked]] ? opposite[asked] : asked;
}
