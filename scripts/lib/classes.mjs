// Which classes in source are token classes, and how to find one in built CSS. Shared by
// check-classes (this project's build) and test-install (a fresh install of the registry).

// Class selectors escape these characters with a leading backslash.
export const BACKSLASH = String.fromCharCode(92);
const special = [":", "/", ".", "[", "]", "%", "(", ")", "#", ","];
export const escapeClass = (cls) => special.reduce((s, ch) => s.split(ch).join(BACKSLASH + ch), cls);

// Colour token utilities, control heights (h-control-md), transition-state and the layout
// roles, widths and regions. Radius roles and layers are checked by rules:check, which
// rejects any value that is not a known name.
export const prefixes =
  "bg|text|border|ring|outline|divide|accent|placeholder|fill|stroke|from|to|h|min-h|max-h|size|shadow|transition|" +
  "gap|gap-x|gap-y|p|px|py|pt|pb|pl|pr|m|mx|my|mt|mb|ml|mr|space-x|space-y|w|min-w|max-w|basis";
export const names =
  "surface|fg|line|brand|positive|warning|danger|disabled|scrim|lift|control|level|size|display|title|heading|body|label|caption|code|state|" +
  "related|group|section|gutter|safe|header|tabbar|reading|form|page|sidebar|rail|inspector";
export const isTokenClass = new RegExp(`(?:^|:)(?:${prefixes})-(?:${names})`);
/** Splits source into class-like words. */
export const token = /[^\s"'`{}()<>=,;]+/g;

/** Whether the built CSS has a rule for the class. */
export const resolves = (css, cls) => css.includes("." + escapeClass(cls));
