// Stand-in for the Menu written with short part names (Menu, MenuItem...) (test menu-c). It renders
// nothing: it exists so an AI answer can be type-checked against this API.
import type * as React from "react";
import type { LucideIcon } from "lucide-react";

import type { KeyName } from "@/components/ui/kbd";

type Keys = readonly (KeyName | (string & {}))[];
type Kids = { children: React.ReactNode; className?: string };

export function Menu(_: { children: React.ReactNode; open?: boolean; onOpenChange?: (open: boolean) => void }) {
  return null;
}
export function MenuTrigger(_: { children: React.ReactElement }) {
  return null;
}
export function MenuContent(_: Kids & { side?: "top" | "bottom"; align?: "start" | "end" }) {
  return null;
}
export function MenuItem(_: Kids & { icon?: LucideIcon; shortcut?: Keys; variant?: "default" | "danger"; disabled?: boolean; onSelect?: () => void }) {
  return null;
}
export function MenuSeparator(_: { className?: string }) {
  return null;
}
export function MenuLabel(_: Kids) {
  return null;
}
export function MenuGroup(_: Kids) {
  return null;
}
export function MenuCheckboxItem(_: Kids & { checked: boolean; onCheckedChange: (checked: boolean) => void; disabled?: boolean }) {
  return null;
}
export function MenuRadioGroup<V extends string>(_: Kids & { value: V; onValueChange: (value: V) => void }) {
  return null;
}
export function MenuRadioItem(_: Kids & { value: string; disabled?: boolean }) {
  return null;
}
export function MenuSub(_: { children: React.ReactNode }) {
  return null;
}
export function MenuSubTrigger(_: Kids & { icon?: LucideIcon; disabled?: boolean }) {
  return null;
}
export function MenuSubContent(_: Kids) {
  return null;
}
