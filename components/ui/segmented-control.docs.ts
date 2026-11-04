import type { ComponentDocs } from "@/lib/docs";

export const segmentedControlDocs: ComponentDocs = {
  name: "Segmented control",
  summary: "One choice out of a few, all visible at once, that takes effect immediately.",
  use: [
    "Two to five short options seen together: a view, a format, a size, a package manager.",
    "label names the group; options is the list; value and onValueChange hold the choice.",
  ],
  instead: [
    { when: "More than five options, or long labels", use: "a select (planned)" },
    { when: "Turning one thing on or off", use: "a switch (planned)" },
    { when: "Doing something", use: "Button" },
  ],
  motion: {
    feeling: "Decisive. The pill glides to the new choice and settles without a bounce.",
    moves: [
      { part: "pill", trigger: "choosing an option", change: "travels to the chosen option (shared layout)", role: "layout" },
      { part: "labels", trigger: "choosing, hover", change: "secondary to default text", role: "state" },
    ],
    reduced: "The pill jumps to the new choice; label colours still fade.",
    donts: ["Don't fade the pill out and in: it's one shape that travels.", "Don't add a bounce: morph may offer one as a personality."],
  },
  keyboard: [
    { keys: ["Tab"], does: "Moves into the group, onto the chosen option, and out again." },
    { keys: ["←", "→"], does: "Moves to the previous or next option and chooses it, wrapping round and skipping disabled ones." },
    { keys: ["↑", "↓"], does: "The same as left and right." },
  ],
  accessibility: [
    'A radio group: screen readers hear "npm, radio button, 2 of 4, checked".',
    "The group needs a label; an icon-only option is read by its label.",
    "Unselected labels are secondary text (6.0:1 or more on the track); tertiary would fail from surface 3 up.",
    "Each option has the touch-sized tap area.",
  ],
  rules: [
    { rule: "Two to five options; more belongs in a select." },
    { rule: "Every group has a label; every icon-only option has a label." },
  ],
  related: [
    { name: "Button", when: "An action rather than a choice" },
    { name: "Menu", when: "A choice among many" },
  ],
  morph: ["Raised pill, underline or brand fill", "Track or none", "Slide or jump", "Bounce on the slide"],
};
