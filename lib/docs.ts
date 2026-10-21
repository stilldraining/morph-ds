/*
 * The shape of a component's write-up: `components/ui/<name>.docs.ts`, beside the
 * component. It holds what the code can't say. Props, contrast and motion timings are
 * read from the code itself when the component page and its AI Markdown are built.
 * The shape grows with the component page (the preview's controls come next).
 */

export type ComponentDocs = {
  /** As it reads in the sidebar and the page title: "Kbd". */
  name: string;
  /** The one line under the title. */
  summary: string;
  /** When it's the right component. Written out in the AI Markdown. */
  use: string[];
  /** When something else is, and what. Written out in the AI Markdown. */
  instead: { when: string; use: string }[];
  /** Decided while the component is designed, never after (AGENTS.md). */
  motion: {
    /** One line, in a person's words. */
    feeling: string;
    /** Each thing that moves. Empty when nothing does, which is a decision too. */
    moves: { part: string; trigger: string; change: string; role: string }[];
    /** What stays with reduced motion on. */
    reduced: string;
    donts: string[];
  };
  /** How it works with a keyboard. Empty when it can't be reached by keyboard. */
  keyboard: { keys: string[]; does: string }[];
  accessibility: string[];
  /** Rules for using it. A rule a check enforces names its rule number. */
  rules: { rule: string; checkedBy?: number }[];
  related: { name: string; when: string }[];
  /** Choices that could differ between styles, kept for morph. */
  morph: string[];
};
