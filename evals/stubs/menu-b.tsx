// Stand-in for the Menu written as one component with a list of items (test menu-b).
// It renders nothing: it exists so an AI answer can be type-checked against this API.
import type * as React from "react";
import type { LucideIcon } from "lucide-react";

import type { KeyName } from "@/components/ui/kbd";

type Keys = readonly (KeyName | (string & {}))[];

export type MenuAction = {
  type?: "item";
  label: string;
  icon?: LucideIcon;
  shortcut?: Keys;
  variant?: "default" | "danger";
  disabled?: boolean;
  onSelect?: () => void;
};

export type MenuEntry =
  | MenuAction
  | { type: "separator" }
  | { type: "label"; label: string }
  | { type: "checkbox"; label: string; checked: boolean; onCheckedChange: (checked: boolean) => void; disabled?: boolean }
  | { type: "radio"; value: string; onValueChange: (value: string) => void; options: readonly { value: string; label: string; disabled?: boolean }[] }
  | { type: "submenu"; label: string; icon?: LucideIcon; disabled?: boolean; items: readonly MenuEntry[] };

export function Menu(_: { trigger: React.ReactElement; items: readonly MenuEntry[]; className?: string }) {
  return null;
}
