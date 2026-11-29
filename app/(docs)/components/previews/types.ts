import type { LucideIcon } from "lucide-react";

/** The preview's current choice for each control: { variant: "primary", size: "md", ... }. */
export type PreviewState = Record<string, string>;

/** A piece of example code and its syntax colour, as the Code block's --code-* tokens name them. */
export type Token = [text: string, kind: "plain" | "keyword" | "string" | "function" | "constant" | "comment"];

/**
 * How the dock shows one control. onPhones false: the component ignores it on phones (below
 * 40rem), such as a sheet's side and size, so the dock leaves it out there.
 */
export type DockControl = { key: string; onPhones?: false } & (
  | { kind: "swatches"; swatch: Record<string, string> }
  | { kind: "letters"; letters: Record<string, string> }
  | { kind: "pictures"; pictures: Record<string, LucideIcon> }
  | { kind: "stepper" }
  /**
   * A state in words, then a switch for the one setting that matters in it (the Sidebar: Open,
   * then Persistent; Closed, then Show icons). toggles: for each state, the two-choice control its
   * switch sets, and which of its choices is on.
   */
  | { kind: "follow"; toggles: Record<string, { key: string; on: string }> }
);

/**
 * A component's preview on its page: how to draw it in a given state, the code for that
 * state, and how the dock shows each control. What each choice means is in its docs file.
 */
export type ComponentPreview = {
  /**
   * choose: for a preview whose own live parts change a control's state (the Sidebar's trigger
   * collapses it), so the dock follows what happened on the stage.
   */
  render: (state: PreviewState, choose: (key: string, value: string) => void) => React.ReactNode;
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
  /**
   * Adjusts the starting state to the reader, once the page is in the browser (the server
   * can't know it): the Kbd starts on the reader's own computer.
   */
  initial?: (state: PreviewState) => PreviewState;
  /**
   * A taller stage (512px rather than 384), with the band under the corner and above the dock
   * kept clear: for a component that grows with a choice, such as a stacked table. "extra" is
   * 608px, for one drawn inside a host, such as a sheet over its small window.
   */
  tall?: boolean | "extra";
};
