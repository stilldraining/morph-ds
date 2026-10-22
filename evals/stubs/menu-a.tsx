// Stand-in for the Menu written with shadcn's part names (test menu-a). It renders
// nothing: it exists so an AI answer can be type-checked against this API.
import type * as React from "react";
import type { LucideIcon } from "lucide-react";

import type { KeyName } from "@/components/ui/kbd";

type Keys = readonly (KeyName | (string & {}))[];
type Kids = { children: React.ReactNode; className?: string };

export function DropdownMenu(_: { children: React.ReactNode; open?: boolean; onOpenChange?: (open: boolean) => void }) {
  return null;
}
export function DropdownMenuTrigger(_: { children: React.ReactElement }) {
  return null;
}
export function DropdownMenuContent(_: Kids & { side?: "top" | "bottom"; align?: "start" | "end" }) {
  return null;
}
export function DropdownMenuItem(_: Kids & { icon?: LucideIcon; shortcut?: Keys; variant?: "default" | "danger"; disabled?: boolean; onSelect?: () => void }) {
  return null;
}
export function DropdownMenuSeparator(_: { className?: string }) {
  return null;
}
export function DropdownMenuLabel(_: Kids) {
  return null;
}
export function DropdownMenuGroup(_: Kids) {
  return null;
}
export function DropdownMenuCheckboxItem(_: Kids & { checked: boolean; onCheckedChange: (checked: boolean) => void; disabled?: boolean }) {
  return null;
}
export function DropdownMenuRadioGroup<V extends string>(_: Kids & { value: V; onValueChange: (value: V) => void }) {
  return null;
}
export function DropdownMenuRadioItem(_: Kids & { value: string; disabled?: boolean }) {
  return null;
}
export function DropdownMenuSub(_: { children: React.ReactNode }) {
  return null;
}
export function DropdownMenuSubTrigger(_: Kids & { icon?: LucideIcon; disabled?: boolean }) {
  return null;
}
export function DropdownMenuSubContent(_: Kids) {
  return null;
}
