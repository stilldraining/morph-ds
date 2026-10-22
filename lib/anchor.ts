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

/** Where an overlay lines up along its trigger: centred (tooltips) or on its start or end edge (menus). */
export type Align = "center" | "start" | "end";

/**
 * For browsers without anchor positioning: places a shown overlay on `side` of its
 * trigger, lined up by `align`, flipping when that side has no room and keeping it on
 * screen. The anchor utility's margins give the gap (and a submenu's rise). Call it
 * after showPopover(), and again if the page scrolls while it is open. Left to right only.
 */
export function placeFallback(trigger: HTMLElement, overlay: HTMLElement, side: Side, align: Align = "center"): Side {
  const t = trigger.getBoundingClientRect();
  overlay.style.margin = "";
  const style = getComputedStyle(overlay);
  const m = { top: parseFloat(style.marginTop) || 0, right: parseFloat(style.marginRight) || 0, bottom: parseFloat(style.marginBottom) || 0, left: parseFloat(style.marginLeft) || 0 };
  overlay.style.margin = "0";
  const o = overlay.getBoundingClientRect();
  const vw = document.documentElement.clientWidth;
  const vh = document.documentElement.clientHeight;
  const room: Record<Side, number> = { top: t.top, bottom: vh - t.bottom, left: t.left, right: vw - t.right };
  // The gap is the margin on the side facing the trigger; it goes with the overlay if it flips.
  const space = { top: m.bottom, bottom: m.top, left: m.right, right: m.left }[side];
  const need = (side === "top" || side === "bottom" ? o.height : o.width) + space;
  const placed = room[side] < need && room[opposite[side]] > room[side] ? opposite[side] : side;

  const clamp = (value: number, size: number, max: number) => Math.min(Math.max(value, 0), Math.max(max - size, 0));
  let left: number;
  let top: number;
  if (placed === "top" || placed === "bottom") {
    const x = align === "start" ? t.left : align === "end" ? t.right - o.width : t.left + t.width / 2 - o.width / 2;
    left = clamp(x, o.width, vw);
    top = placed === "top" ? t.top - space - o.height : t.bottom + space;
  } else {
    const y = align === "start" ? t.top + m.top : align === "end" ? t.bottom - o.height : t.top + t.height / 2 - o.height / 2;
    top = clamp(y, o.height, vh);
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
