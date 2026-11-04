// Generated from app/globals.css by `npm run tokens:sync`. Do not edit by hand:
// change the token in globals.css and re-run the sync.

// In TypeScript the types lead: shadcn's installer drops the comments above a file's first
// line of code, which would take the note on duration with it.
export type DurationStep = keyof typeof duration;
export type Curve = keyof typeof ease;

/** Durations in seconds, keyed by their name in milliseconds: duration[150] is --duration-150. */
export const duration = {
  0: 0,
  50: 0.05,
  100: 0.1,
  150: 0.15,
  200: 0.2,
  250: 0.25,
  300: 0.3,
  350: 0.35,
  400: 0.4,
  500: 0.5,
  800: 0.8,
  1600: 1.6,
} as const;

/** Curves as cubic-bezier points: ease.out is --ease-out. */
export const ease = {
  out: [0.2, 0, 0, 1],
  in: [0.4, 0, 1, 1],
  inOut: [0.4, 0, 0.2, 1],
} as const satisfies Record<string, readonly [number, number, number, number]>;

/** Seconds between siblings that arrive as a group. */
export const staggerStep = 0.03;
