// Stand-in for the Button as the Menu tests (2026-10-22) knew it: an icon given as the icon
// itself, icon={Ellipsis}. The real Button now takes an element, icon={<Ellipsis />}; this
// keeps those tests' answers scored under the conditions they were written in.
import type { LucideIcon } from "lucide-react";

import type { ButtonProps } from "../../components/ui/button";

type Then<T> = T extends unknown ? { [K in keyof T]: K extends "icon" | "iconEnd" ? LucideIcon : T[K] } : never;

export function Button(_: Then<ButtonProps>) {
  return null;
}
