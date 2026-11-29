import { createLucideIcon, type IconNode } from "lucide-react";

/*
 * The dock's icon-position pictures, round 5's: a line for the label, a small square for the
 * icon, a chevron for an icon after. No outline around them, since at 16px it was too much detail.
 * Shared by every stage with an Icon control, so they read the same everywhere.
 */
export const NoIcon = createLucideIcon("PreviewNoIcon", [["path", { d: "M5 12h14", key: "a" }]]);
export const IconBefore = createLucideIcon("PreviewIconBefore", [
  ["rect", { x: "2.5", y: "9", width: "6", height: "6", rx: "1.5", key: "a" }],
  ["path", { d: "M12 12h9.5", key: "b" }],
]);
export const IconAfter = createLucideIcon("PreviewIconAfter", [
  ["path", { d: "M2.5 12h10", key: "a" }],
  ["path", { d: "m16 10.5 2.75 2.75 2.75-2.75", key: "b" }],
]);
export const IconOnly = createLucideIcon("PreviewIconOnly", [["rect", { x: "8.5", y: "8.5", width: "7", height: "7", rx: "1.5", key: "a" }]]);

/*
 * Which side something opens on: a small square for the trigger, and a bar on that side for
 * what opens. Used by stages with a Side control (Tooltip, Sheet).
 */
const trigger: IconNode[number] = ["rect", { x: "9", y: "9", width: "6", height: "6", rx: "1.5", key: "t" }];
export const SideTop = createLucideIcon("PreviewSideTop", [trigger, ["path", { d: "M7 4.5h10", key: "s" }]]);
export const SideRight = createLucideIcon("PreviewSideRight", [trigger, ["path", { d: "M19.5 7v10", key: "s" }]]);
export const SideBottom = createLucideIcon("PreviewSideBottom", [trigger, ["path", { d: "M7 19.5h10", key: "s" }]]);
export const SideLeft = createLucideIcon("PreviewSideLeft", [trigger, ["path", { d: "M4.5 7v10", key: "s" }]]);
