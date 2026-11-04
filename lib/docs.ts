/*
 * The shape of a component's write-up: `components/ui/<name>.docs.ts`, beside the
 * component. It holds what the code can't say. Props, contrast and motion timings are
 * read from the code itself when the component page and its AI Markdown are built.
 * The shape grows with the component page.
 */

/** One thing the preview's dock can change, and what each choice means. */
export type PreviewControl = {
  /** The key the component's preview reads: "variant". */
  key: string;
  /** As the dock and the AI Markdown name it: "Variant". */
  name: string;
  /** Each choice, with the sentence the stage's corner shows when it's chosen or pointed at. */
  options: { value: string; label: string; explain: string }[];
};

/**
 * A colour pair to measure: the text or line (fg) on each fill it sits on, each composited
 * over every surface. The docs builder measures it from the live tokens.
 */
export type ContrastPair = {
  /** What the pair is, in words: "Primary label". */
  label: string;
  /** The token drawn: "fg-on-brand", "line-focus". */
  fg: string;
  /** The fills it sits on, each state's: ["brand", "brand-hover"]; "surface" for none. Leave out for the bare surface only. */
  on?: string[];
  /** The ratio WCAG asks for: 4.5 for text, 3 for icons and focus rings, null when exempt (disabled). */
  needs: number | null;
};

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
  /** What it does for screen readers, touch and focus, and what the user of it must do. For the Markdown copy; the page doesn't show it. */
  accessibility: string[];
  /** Rules for using it. A rule a check enforces names its rule number. */
  rules: { rule: string; checkedBy?: number }[];
  related: { name: string; when: string }[];
  /** The Installation section's "Use it" example: an import and the smallest real use. */
  usage?: string;
  /** Under the API table: where any prop it doesn't list goes. */
  apiNote?: string;
  /**
   * For the AI guide: small, complete examples of real jobs. Each is a whole file, imports
   * included; the guide builder copies them into lib/generated/guide-examples, where the
   * type check and the rule check run on them.
   */
  examples?: { title: string; code: string }[];
  /**
   * For the AI guide: what an agent may remember from other libraries that is not so here,
   * each with what to write instead: "There's no asChild: give it href to navigate."
   */
  notLike?: string[];
  /** Its colour pairs, measured from the tokens by the docs builder. For the Markdown copy and the contrast check; the page doesn't show them. */
  contrast?: ContrastPair[];
  /** Choices that could differ between styles, kept for morph. */
  morph: string[];
  /** The component page's preview: what the dock changes, where it starts, and what each tool shows. */
  preview?: {
    controls: PreviewControl[];
    /** The choice of each control when the page opens, and on Reset. */
    start: Record<string, string>;
    /** What the corner says when each preview tool is switched on. */
    tools: { slow: string; reduced: string; taps: string };
  };
};
