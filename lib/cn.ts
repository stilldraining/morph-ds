import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

/**
 * tailwind-merge only knows Tailwind's built-in scale, so it reads custom
 * `text-h1` / `text-caption` utilities as text *colors* and silently drops
 * them next to `text-fg`. Registering them as font sizes fixes that.
 */
const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      "font-size": [
        { text: ["h1", "h2", "h3", "h4", "h5", "body-lg", "body", "caption"] },
      ],
    },
  },
});

/** Join class names; later classes win over conflicting earlier ones. */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
