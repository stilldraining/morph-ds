import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

const typeRoles = [
  "display-lg", "display-md", "display-sm",
  "title-md", "title-sm",
  "heading-md", "heading-sm",
  "body-lg", "body-md", "body-sm",
  "label-lg", "label-md", "label-sm",
  "caption",
  "code-md", "code-sm",
];
const typeSizes = [12, 13, 14, 15, 16, 18, 20, 24, 28, 32, 36, 40, 48, 56, 64, 72, 80].map((s) => `size-${s}`);

/**
 * tailwind-merge only knows Tailwind's built-in scales. Without this it reads
 * `text-body-md` or `text-size-18` as a text *colour* and drops it next to
 * `text-fg-default`, and it can't tell that `rounded-card`, `shadow-level-2`,
 * `h-control-md`, `z-popover`, `transition-state`, `gap-group` or `max-w-reading` conflict with
 * their siblings. Registering the
 * system's own names makes later classes win correctly.
 */
const twMerge = extendTailwindMerge<"icon-size">({
  extend: {
    theme: {
      text: [...typeRoles, ...typeSizes],
      radius: ["inline", "control", "card", "overlay", "panel"],
      shadow: ["level-1", "level-2", "level-3", "level-4"],
      spacing: ["control-xs", "control-sm", "control-md", "control-lg", "related", "group", "section", "gutter", "safe", "header", "tabbar"],
      container: ["reading", "form", "page", "sidebar", "rail", "inspector", "toast"],
    },
    classGroups: {
      z: [{ z: ["sticky", "dropdown", "overlay", "popover", "toast", "tooltip"] }],
      transition: [{ transition: ["state"] }],
      "grid-cols": [{ "grid-fill": ["sm", "md", "lg"] }],
      "icon-size": [{ icon: ["xs", "sm", "md", "lg", "xl", "2xl"] }],
    },
  },
});

/** Join class names; later classes win over conflicting earlier ones. */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
