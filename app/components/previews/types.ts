import type { LucideIcon } from "lucide-react";

/** The preview's current choice for each control: { variant: "primary", size: "md", ... }. */
export type PreviewState = Record<string, string>;

/** A piece of example code and its syntax colour, as the Code block's --code-* tokens name them. */
export type Token = [text: string, kind: "plain" | "keyword" | "string" | "function" | "constant" | "comment"];

/** How the dock shows one control. */
export type DockControl =
  | { key: string; kind: "swatches"; swatch: Record<string, string> }
  | { key: string; kind: "letters"; letters: Record<string, string> }
  | { key: string; kind: "pictures"; pictures: Record<string, LucideIcon> }
  | { key: string; kind: "stepper" };

/**
 * A component's preview on its page: how to draw it in a given state, the code for that
 * state, and how the dock shows each control. What each choice means is in its docs file.
 */
export type ComponentPreview = {
  render: (state: PreviewState) => React.ReactNode;
  code: (state: PreviewState) => Token[][];
  /** The example's file name, over its code. */
  file: string;
  dock: DockControl[];
  /**
   * Why a choice doesn't apply to the current state, such as Selected on a primary button:
   * the reason is shown under it in the state menu. Nothing when it applies.
   */
  unavailable: (state: PreviewState, key: string, value: string) => string | undefined;
  /** Puts the state right after a change made another choice impossible. */
  settle: (state: PreviewState) => PreviewState;
};
