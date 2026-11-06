// The sections every component guide has, in this order, under these exact headings. Fixed so
// anything that points into a guide can rely on them: the rule check links a problem to the
// section that explains it, the MCP hands back only the sections asked for, and an agent can
// read one section with grep. The guides build (scripts/build-guides.mjs) writes them and fails
// on a guide missing one. Only Node's own modules, like the rest of morph-ds.

/** Each section's id, the slug of its heading as GitHub and most Markdown tools make it (`button.md#rules`), and its heading. */
export const guideSections = [
  { id: "not-what-you-may-remember", title: "Not what you may remember" },
  { id: "rules", title: "Rules" },
  { id: "use", title: "Use" },
  { id: "examples", title: "Examples" },
  { id: "props", title: "Props" },
  { id: "built-in-dont-rebuild", title: "Built in; don't rebuild" },
  { id: "related", title: "Related" },
  { id: "the-system-around-it", title: "The system around it" },
  { id: "install", title: "Install" },
  { id: "changes", title: "Changes" },
];

/** The sections of a recipe's guide: a whole screen, built from the components. */
export const recipeSections = [
  { id: "uses", title: "Uses" },
  { id: "keep", title: "Keep" },
  { id: "code", title: "Code" },
];

/** The heading of a section, by id. */
export const sectionTitle = (id) => {
  const section = guideSections.find((s) => s.id === id);
  if (!section) throw new Error(`No guide section "${id}"`);
  return section.title;
};

/**
 * A guide's text cut into its sections: { intro, sections: { [id]: text } }. A section's text runs
 * from its heading to the next of the fixed headings, so a `##` inside an example stays put.
 */
export function splitGuide(text) {
  const lf = text.replace(/\r\n/g, "\n");
  const at = guideSections.map((s) => ({ ...s, index: lf.indexOf(`\n## ${s.title}\n`) })).filter((s) => s.index >= 0).sort((a, b) => a.index - b.index);
  const sections = {};
  at.forEach((s, i) => {
    sections[s.id] = lf.slice(s.index + 1, i + 1 < at.length ? at[i + 1].index : undefined).trim();
  });
  return { intro: lf.slice(0, at[0]?.index ?? lf.length).trim(), sections };
}
