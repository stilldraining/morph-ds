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
  /**
   * Each choice, with the sentence the stage's corner shows when it's chosen or pointed at.
   * short is its label in the phone dock, where a stage with several word choices runs out of room.
   */
  options: { value: string; label: string; short?: string; explain: string }[];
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

/**
 * What to use instead, and when. `use` is a component (by its name), a planned component (by its
 * name in lib/planned.ts), or something that isn't a component at all ("a page"). A planned one
 * says what to use until it exists: its own `until`, or this entry's when the advice differs here.
 */
export type Instead = { when: string; use: string; until?: string };

/** One version of a component, newest first: what changed, in words an agent updating a project can act on. */
export type Change = { version: string; date: string; note: string };

/**
 * A component the system will have but doesn't yet, recorded so an agent asking for it learns it's
 * coming and what to use until then (lib/planned.ts). It joins the catalogue like a real one.
 */
export type PlannedComponent = {
  name: string;
  summary: string;
  aliases: string[];
  jobs: string[];
  /** What to use until it exists, naming today's components. */
  until: string;
};

/**
 * A recipe: a whole screen built from the system's components, the way the system means them to
 * be put together (`recipes/<id>.recipe.ts`, beside its code, `recipes/<id>.tsx`). The code is a
 * real file, so the type check, the lint and the rule check run on it as product code; the guides
 * build writes its guide (public/recipes/<id>.md), its page (app/recipes/<id>) and its entry in
 * the catalogue. Which components it uses is read from its imports, never written down.
 */
export type RecipeDocs = {
  /** "Settings page". */
  name: string;
  summary: string;
  /** Other names for this screen: "preferences", "account page". */
  aliases: string[];
  /** The jobs it does: "let people change their account and preferences". */
  jobs: string[];
  /** The component the file exports, which its page renders. */
  exports: string;
  /** What to keep when adapting it: the decisions that make it right, each with its reason. */
  keep: string[];
  /**
   * Planned components it stands in for, by name (lib/planned.ts): "Switch". Once one is built,
   * the guides build fails until the recipe uses it.
   */
  standsInFor?: string[];
};

export type ComponentDocs = {
  /** As it reads in the sidebar and the page title: "Kbd". */
  name: string;
  /** The one line under the title. */
  summary: string;
  /**
   * Other names people and other libraries use for it (Sheet: "drawer", "side panel"). Searched by
   * the catalogue, the MCP and an agent grepping the ui folder, so one asking for a drawer finds the Sheet.
   */
  aliases: string[];
  /** The jobs it does, in the words of someone building a screen: "edit a record without leaving the page". */
  jobs: string[];
  /** Its versions, newest first; the first is the version it's at. */
  changes: Change[];
  /** When it's the right component. Written out in the AI Markdown. */
  use: string[];
  /** When something else is, and what. Written out in the AI Markdown. */
  instead: Instead[];
  /** Decided while the component is designed, never after (AGENTS.md). */
  motion: {
    /** One line, in a person's words. */
    feeling: string;
    /** Each thing that moves. Empty when nothing does, which is a decision too. */
    /**
     * Each thing that moves, and the motion audit's step that plays it (tests/motion/live.mjs): a step
     * of this component's, "dock: <control>" for a change of a stage control, "<composition> / <step>"
     * for where it meets another component (app/stages/compose), or "none" only with an exception the
     * owner approved in tests/motion/exceptions.mjs.
     */
    moves: { part: string; trigger: string; change: string; role: string; audit: string }[];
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
  /**
   * What's true of its look in today's style only, which a morph style could make false: "a toggle
   * that's on takes the brand tint". Kept out of the rules, notLike and use, which hold in every style,
   * so morph can swap these lines without touching the rest. Name colours by role, never by hue.
   */
  looks?: string[];
  /** The component page's preview: what the dock changes, where it starts, and what each tool shows. */
  preview?: {
    controls: PreviewControl[];
    /** The choice of each control when the page opens, and on Reset. */
    start: Record<string, string>;
    /** The control whose choice the corner explains when the page opens; the first when left out. */
    corner?: string;
    /**
     * What the corner says on a phone when the component ignores every control there, so the
     * dock leaves them all out: what a phone gets instead (a sheet: always from the bottom).
     */
    phone?: string;
    /**
     * What the corner says when each preview tool is switched on. A tool is offered only where
     * it shows something, so leave out the ones that don't; with none, the stage has no rail.
     */
    tools?: {
      /** Something moves: slow motion and reduced motion show it. */
      slow?: string;
      reduced?: string;
      /** Something can be tapped: its tap areas. */
      taps?: string;
      /** For a component that answers to its container's width: what narrowing the stage shows. */
      narrow?: string;
    };
  };
};
