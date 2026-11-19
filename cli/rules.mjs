// The design system's rules, read from source. One engine for both checks: the system's own
// (scripts/check-rules.mjs, every rule on the components) and the one people run in their own
// projects (npx morph-ds check, the rules for product code). Rules 1 to 4 are the Dark UI
// Elevation spec's AI directives; the rest are this system's own foundations.
//
//   1  no pure black                       6  no clickable <div> or <span>
//   2  no shadows or rings                 7  spacing on the 4px grid
//   3  no raw colours: tokens only         8  radius by role
//   4  one file per component, no CSS;     9  named layers, no z-index numbers
//      Motion only via "motion/react"
//   5  dark only: no `dark:` variants     10  icons only through <Icon>
//                                         11  color tokens match their role
//                                         12  type: roles in components, primitives
//                                             allowed in product code, never arbitrary
//                                         13  motion: roles in components, box values
//                                             in product code, never made-up timing
//                                         14  motion stays cheap and accessible: no
//                                             transition-all, one reduced-motion root
//                                         15  components answer to their container,
//                                             not the screen
//                                         16  sizes from the system: no h-screen or
//                                             vh/vw, no arbitrary widths or heights
//                                         17  keys stay readable: no <Kbd> in
//                                             tertiary or disabled text
//                                         18  a link card holds no other links
//                                             or buttons
//                                         19  every table has a caption or label
//                                         20  interactive patterns come from Base UI
//                                         21  product code uses the system's component,
//                                             not the raw element it replaces
//                                         22  a component's className is for placement
//                                         23  one primary button per view
//                                         24  navigation is a link, not a click handler
//
// Only Node's own modules, like the rest of morph-ds. Rules 17 to 19 and 22 to 24 read the JSX tree with
// TypeScript's parser, which the caller passes in (the project's own); without it they're skipped.

const palette =
  "red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose|slate|gray|zinc|neutral|stone|white|black";
const utilities = "bg|text|border|ring|outline|fill|stroke|from|via|to|divide|accent|caret|decoration|placeholder";

// Rules 1 to 6 match patterns anywhere in the source.
const patternChecks = [
  { rule: 1, message: "pure black", re: /#0{3}(?:0{3})?(?![0-9a-fA-F])/g },
  {
    // Shadows only through the depth channel: shadow-level-1 to 4 (or shadow-none).
    // Matches shadow-sm/md/lg/[...], drop-shadow and box-shadow. A bare `shadow` class
    // is not matched, because the word also appears in ordinary copy.
    rule: 2,
    message: "shadow outside the depth channel; use shadow-level-1 to shadow-level-4",
    re: /(?<![\w-])(?:drop-)?shadow-(?!(?:none|level-[1-4])(?![\w-]))[\w[\]/.%-]+|(?<![\w-])drop-shadow(?![\w-])|box-?shadow/gi,
  },
  {
    rule: 3,
    message: "arbitrary colour value; use a semantic token",
    re: /(?<![\w-])(?:bg|text|border|outline|divide|fill|stroke|from|via|to|accent|caret|decoration|placeholder)-\[(?:#|rgb|hsl|oklch|oklab|color-mix|var\()/g,
  },
  {
    // Tailwind draws rings with box-shadow.
    rule: 2,
    message: "ring renders as a box-shadow; use border or outline",
    re: /(?<![\w-])ring-[\w/[\].%-]+/g,
  },
  { rule: 3, message: "raw hex colour; use a token", re: /#[0-9a-fA-F]{6}\b|#[0-9a-fA-F]{3}\b/g },
  { rule: 3, message: "raw colour function; use a token", re: /\b(?:rgba?|hsla?|oklch|oklab)\(/g },
  {
    rule: 3,
    message: "Tailwind palette colour; use a token (bg-surface-1, text-fg-secondary, bg-brand, border-line-subtle...)",
    re: new RegExp(`(?<![\\w-])(?:${utilities})-(?:${palette})(?:-\\d{2,3})?(?![\\w-])`, "g"),
  },
  { rule: 5, message: "dark: variant; the system is dark only", re: /(?<![\w-])dark:/g },
  { rule: 6, message: "clickable <div>/<span>; use <button> or <a>", re: /<(?:div|span)\b[^>]*\bonClick=/g },
  {
    // Spring physics are never hand-tuned in place: springs come from spring(step) or a role.
    rule: 13,
    message: "hand-set spring physics; use a role from @/lib/motion, or spring(step) in product code",
    re: /\b(?:visualDuration|stiffness|damping|bounce|mass|restDelta|restSpeed)\s*:\s*-?[\d.]/g,
  },
  {
    rule: 14,
    message: "MotionConfig outside <MotionRoot> can override the reduced-motion policy; wrap the app in <MotionRoot> once",
    re: /<MotionConfig\b/g,
    exceptMotionRoot: true,
  },
  {
    rule: 14,
    message: "motion-safe:/motion-reduce: follow only the device and ignore data-motion; use the system's loops or a Motion role",
    re: /(?<![\w-])motion-(?:safe|reduce):/g,
  },
  {
    // A phone's address bar makes 100vh taller than the visible screen, and 100vw includes the scrollbar.
    rule: 16,
    message: "vh/vw units; use dvh (h-dvh, min-h-dvh) or a percentage",
    re: /(?<![\w.-])\d+(?:\.\d+)?v[hw](?!\w)/g,
  },
];

// Rule 13 in components: timing comes only from motionRole and transition-state.
const strictMotionChecks = [
  {
    message: "literal timing in a component; use a role from motionRole",
    re: /\b(?:duration|delay|ease|repeatDelay)\s*:\s*(?:-?[\d.]|\[|["'`])/g,
  },
  { message: 'hand-set animation type in a component; use a role from motionRole', re: /\btype\s*:\s*["'](?:spring|tween|inertia|keyframes)["']/g },
  { message: "spring() and tween() are the box; components use motionRole", re: /(?<![\w.])(?:spring|tween)\(/g },
  { message: "inline CSS transition in a component; use transition-state", re: /\btransition\s*:\s*["'`]/g },
];

// Rules 7 to 9 look at each class token, with any variant prefix (hover:, md:) removed.
const spacingSteps = new Set(["0", "0.5", "1", "1.5", "2", "3", "4", "5", "6", "8", "10", "12", "16", "20", "24"]);
// Layout roles. related, group and section work with every spacing utility; gutter and safe
// exist only as px-gutter, pb-gutter, pt-safe and pb-safe.
const spacingRoles = { related: null, group: null, section: null, gutter: ["px", "pb"], safe: ["pt", "pb"] };
const spacingUtility =
  /^-?(gap-x|gap-y|space-x|space-y|px|py|pt|pr|pb|pl|ps|pe|mx|my|mt|mr|mb|ml|ms|me|gap|p|m)-(.+)$/;
const radiusRoles = new Set(["none", "inline", "control", "card", "overlay", "panel", "full"]);
const radiusUtility = /^rounded(?:-(t|r|b|l|s|e|tl|tr|br|bl|ss|se|es|ee))?(?:-(.+))?$/;
const layers = new Set(["sticky", "dropdown", "overlay", "popover", "toast", "tooltip", "0", "auto"]);
const layerUtility = /^-?z-(.+)$/;

// Rule 11: a color token only goes with the utilities of its role.
const colorUtility =
  /^(bg|text|border(?:-[trblxyse])?|divide(?:-[xy])?|outline|placeholder|decoration|caret|fill|stroke|from|via|to|accent)-(fg|line|surface|brand|positive|warning|danger|disabled|scrim|lift)(?=$|[-/])/;
const roleOf = (family) => (family === "fg" ? "fg" : family === "line" ? "line" : "fill");
const roleUtilities = {
  fg: ["text", "placeholder", "decoration", "caret", "fill", "stroke"],
  line: ["border", "divide", "outline", "decoration"],
  fill: ["bg", "from", "via", "to", "fill", "accent"],
};
const roleAdvice = {
  fg: "fg-* tokens are text and icon colors: text-fg-*",
  line: "line-* tokens are edges: border-line-*, divide-line-*, outline-line-*",
  fill: "surface and fill tokens are backgrounds: bg-*",
};

// Rule 12: type. Components use roles only; product code may also use the size
// primitives and Tailwind's weights; nobody uses Tailwind's own sizes or arbitrary values.
const twSizes = /^text-(?:xs|sm|base|lg|xl|[2-9]xl)$/;
const sizePrimitive = /^text-size-\d+$/;
const weightUtility = /^font-(thin|extralight|light|normal|medium|semibold|bold|extrabold|black)$/;
const offWeights = new Set(["thin", "extralight", "black"]);

function typeProblems(bare, strict) {
  if (twSizes.test(bare)) return [12, `${bare} is Tailwind's scale, not ours; use a role (text-body-md) or, in product code, a size (text-size-14)`];
  if (/^text-\[\d/.test(bare)) return [12, "arbitrary font size; use a role, or add a size primitive"];
  if (/^font-\[/.test(bare)) return [12, "arbitrary font value; use a role, a family (font-sans, font-display, font-mono) or a weight"];
  if (/^leading-/.test(bare) && bare !== "leading-none") return [12, "line height override; roles and sizes carry their line height (leading-none is allowed)"];
  if (/^tracking-\[/.test(bare)) return [12, "arbitrary letter spacing; roles and sizes carry their tracking"];
  const weight = weightUtility.exec(bare);
  if (weight && offWeights.has(weight[1])) return [12, `${bare} is outside the weight range; use font-light to font-extrabold`];
  if (strict) {
    if (sizePrimitive.test(bare)) return [12, `${bare} is a primitive; components use roles (text-body-md, text-label-sm...)`];
    if (weight) return [12, `${bare} in a component; the role carries the weight`];
    if (/^tracking-/.test(bare)) return [12, `${bare} in a component; the role carries the tracking`];
  }
  return null;
}

// Rules 13 and 14: motion classes. Components use transition-state and the two loops;
// product code may also use the box's durations and Tailwind's curves.
const loops = new Set(["spin", "pulse", "none"]);

function motionProblems(bare, strict, durations) {
  if (bare === "transition-all") return [14, "transition-all animates layout properties too; use transition-state"];
  if (/^transition-\[/.test(bare)) return [14, "arbitrary transition list; use transition-state, or Motion for movement"];
  if (bare === "transition-elevation") return [13, "transition-elevation is now transition-state"];
  if (/^(?:duration|delay|ease)-\[/.test(bare)) return [13, "arbitrary timing; use a duration from the box (duration-150) or a role"];
  const step = /^(?:duration|delay)-(\d+)$/.exec(bare);
  if (step && !durations.has(step[1])) {
    return [13, `${bare} is not in the box; durations are ${[...durations].join(", ")}`];
  }
  const animate = /^animate-(.+)$/.exec(bare);
  if (animate && !loops.has(animate[1])) return [13, `${bare} is not one of the system's loops; use animate-spin or animate-pulse`];
  if (strict) {
    if (/^(?:duration|delay|ease)-/.test(bare)) return [13, `${bare} in a component; use transition-state or a role from motionRole`];
    if (/^transition(?:-(?:colors|opacity|shadow|transform|discrete))?$/.test(bare)) {
      return [13, `${bare} in a component; use transition-state for colour changes, Motion roles for movement`];
    }
  }
  return null;
}

// Rules 15 and 16: layout. Components respond to their container (@md:), never the screen
// (md:); nobody uses screen units or made-up widths and heights.
const screenVariant = /(?:^|:)(?:max-)?(?:sm|md|lg|xl|2xl):|(?:^|:)(?:min|max)-\[[^\]]*\]:/;
const sizeUtility = /^-?(?:w|h|min-w|max-w|min-h|max-h|size|basis|inset|inset-x|inset-y|top|right|bottom|left)-(.+)$/;

function layoutProblems(cls, bare, strict) {
  // `sm:` with nothing after it is an object key (a size map), not a class.
  if (strict && bare && screenVariant.test(cls)) {
    return [15, `${cls} responds to the screen; components respond to their container: @container on a parent, then @md: on the child`];
  }
  const size = sizeUtility.exec(bare);
  if (size) {
    const value = size[1];
    if (value === "screen") return [16, `${bare}: a phone's address bar makes the screen taller than it looks; use ${bare.replace("screen", "dvh")}`];
    if (value.startsWith("[") && !/^\[(?:\d+(?:\.\d+)?%|calc\(100%-[^\]]*\))\]$/.test(value)) {
      return [16, `arbitrary size ${bare}; use a spacing step, a fraction (w-1/2), a content width (max-w-reading) or a region (w-sidebar)`];
    }
  }
  return null;
}

function tokenProblems(cls, strict, durations) {
  const bare = cls.replace(/^(?:[a-z0-9-@]+:)+/, "");

  const layout = layoutProblems(cls, bare, strict);
  if (layout) return layout;

  const type = typeProblems(bare, strict);
  if (type) return type;

  const motion = motionProblems(bare, strict, durations);
  if (motion) return motion;

  const color = colorUtility.exec(bare);
  if (color) {
    const utility = color[1].replace(/-.*$/, "");
    const role = roleOf(color[2]);
    if (!roleUtilities[role].includes(utility)) return [11, `${bare} uses a ${role} token with ${utility}-; ${roleAdvice[role]}`];
  }

  const spacing = spacingUtility.exec(bare);
  if (spacing) {
    const [, utility, value] = spacing;
    const auto = value === "auto" && /^m/.test(utility);
    if (value.startsWith("[")) return [7, "arbitrary spacing; use a role (gap-group) or a step on the 4px grid"];
    if (value in spacingRoles) {
      const only = spacingRoles[value];
      if (only && !only.includes(utility.replace(/^-/, ""))) return [7, `${value} exists only as ${only.map((u) => `${u}-${value}`).join(" and ")}`];
    } else if (!spacingSteps.has(value) && !auto) {
      return [7, `spacing step ${value} is off the grid; use a role (related, group, section) or 0.5, 1, 1.5, 2, 3, 4, 5, 6, 8, 10, 12, 16, 20 or 24`];
    }
  }

  const radius = radiusUtility.exec(bare);
  if (radius) {
    const value = radius[2];
    if (!value) return [8, "bare rounded; name the role: rounded-inline, -control, -card, -overlay, -panel or -full"];
    if (!radiusRoles.has(value)) return [8, `rounded-${value} is a size, not a role; use rounded-inline, -control, -card, -overlay, -panel or -full`];
  }

  const layer = layerUtility.exec(bare);
  if (layer && !layers.has(layer[1])) {
    return [9, "z-index number; use z-sticky, -dropdown, -overlay, -popover, -toast or -tooltip"];
  }
  return null;
}

// Motion is the animation runtime: components import it from "motion/react" only. Overlays
// place themselves with @/lib/anchor and find open modals with @/lib/overlays. The code block
// and the install command colour code with @/lib/highlight (Shiki, on the server); the install
// command and the command line share the reader's package manager through @/lib/package-manager.
// A component's write-up (<name>.docs.ts) may also import its type from @/lib/docs.
const allowedImport = (spec, typeOnly, docs) =>
  (typeOnly && spec === "@/lib/docs" && docs) ||
  spec === "react" ||
  spec === "react-dom" ||
  spec === "lucide-react" ||
  spec === "motion/react" ||
  spec === "@/lib/cn" ||
  spec === "@/lib/motion" ||
  spec === "@/lib/anchor" ||
  spec === "@/lib/overlays" ||
  spec === "@/lib/highlight" ||
  spec === "@/lib/package-manager" ||
  // Base UI does the behaviour of interactive parts, one component entry at a time.
  /^@base-ui\/react\/[\w-]+$/.test(spec) ||
  /^@\/components\/ui\/[\w-]+$/.test(spec);

/**
 * Rules that read the JSX tree.
 * 17: a key's text takes the colour of what it sits in, and tertiary or disabled text
 *     drops below 4.5:1 on a key's fill. Follows the nearest text-fg-* class to every <Kbd>.
 * 18: a link card is one link, and one link can't contain another, so nothing inside a
 *     <Card href> may be a link or a button.
 * 19: every table has a name for screen readers: a <TableCaption> inside it, or an
 *     aria-label or aria-labelledby on it.
 */
const clickable = new Set(["a", "button", "Button", "Link"]);

/*
 * Rule 22: a system component's className is for placement (margin, flex and grid placement,
 * position); its look comes from its props. Each kind of restyle, and what to do instead. Width
 * is placement for a component that fills a space (an Input, a Table) but restyles a control that
 * sizes to its label. Table cells may also take a text colour, which is how a description column
 * is set, and the Icon is left to rule 10.
 */
const restyles = [
  { kind: "colour", re: /^(?:bg|fill|stroke|from|via|to|accent|caret|decoration|placeholder|opacity)-|^text-fg-/, advice: "choose a variant or tone" },
  { kind: "edge", re: /^(?:border|outline|divide)(?:$|-)|^rounded(?:$|-)/, advice: "its edge and corners come with it" },
  { kind: "type", re: /^text-(?:display|title|heading|body|label|caption|code|size)-|^(?:font|leading|tracking)-|^(?:uppercase|lowercase|capitalize|italic)$/, advice: "its type comes with it" },
  { kind: "padding", re: /^-?p[xytrblse]?-/, advice: "its padding comes with its size" },
  { kind: "height", re: /^(?:h|min-h|max-h|size)-/, advice: "choose a size" },
  { kind: "width", re: /^(?:w|min-w|max-w)-/, advice: "it sizes to its label: fullWidth fills a container, and reserve keeps the width of its widest label" },
  { kind: "shadow", re: /^shadow(?:$|-)/, advice: "depth comes from the surface it sits on" },
];
/** Controls that size to their label, where a width restyles them. */
const sizedToLabel = new Set(["button", "button-group", "kbd", "segmented-control"]);
/** The app shell's scrolling region, which an app pads to line its first title up with its own page. */
const paddedRegions = new Set(["SidebarContent"]);
/** Left to other rules: the Icon to rule 10; MotionRoot draws nothing. */
const unstyled = new Set(["icon", "motion-root"]);
/** A class without its variants (hover:, @md:, [&>svg]:), as rule 22 judges it. */
function bareClass(cls) {
  let depth = 0;
  let cut = 0;
  for (let i = 0; i < cls.length; i++) {
    if (cls[i] === "[") depth++;
    else if (cls[i] === "]") depth--;
    else if (cls[i] === ":" && depth === 0) cut = i + 1;
  }
  return cls.slice(cut).replace(/^!/, "");
}
function restyleOf(cls, stem, part) {
  const bare = bareClass(cls);
  for (const { kind, re, advice } of restyles) {
    if (!re.test(bare)) continue;
    if (kind === "padding" && paddedRegions.has(part)) continue;
    if (kind === "width" && !sizedToLabel.has(stem)) continue;
    // A table's description column takes secondary text.
    if (kind === "colour" && stem === "table" && /^text-fg-/.test(bare)) continue;
    return advice;
  }
  return null;
}

/** Navigation a click handler does and nothing else: what href is for (rule 24). */
const navigationCall = /^(?:router\.(?:push|replace)|navigate|redirect|(?:window\.)?location\.assign)$/;
const navigationAssign = /^(?:window\.)?location(?:\.href)?$/;

function treeProblems(ts, file, code, strict = false) {
  const kind = /\.[jt]sx$/.test(file) ? ts.ScriptKind.TSX : /\.js$/.test(file) ? ts.ScriptKind.JSX : ts.ScriptKind.TS;
  const source = ts.createSourceFile(file, code, ts.ScriptTarget.Latest, true, kind);
  const found = [];
  const attrsOf = (node) => (ts.isJsxElement(node) ? node.openingElement : node).attributes.properties.filter(ts.isJsxAttribute);
  const hasAttr = (node, name) => attrsOf(node).some((a) => a.name.getText(source) === name);
  const toneOf = (node) => {
    for (const attr of attrsOf(node)) {
      if (attr.name.getText(source) === "className" && attr.initializer) {
        const tones = [...attr.initializer.getText(source).matchAll(/(?<![\w-])text-fg-([a-z]+)(?![\w-])/g)];
        if (tones.length) return tones.at(-1)[1];
      }
    }
    return null;
  };
  const tagOf = (node) => (ts.isJsxElement(node) ? node.openingElement : node).tagName.getText(source);
  const contains = (node, name) => {
    let hit = false;
    const look = (n) => {
      if (hit) return;
      if ((ts.isJsxElement(n) || ts.isJsxSelfClosingElement(n)) && tagOf(n) === name) hit = true;
      else ts.forEachChild(n, look);
    };
    ts.forEachChild(node, look);
    return hit;
  };

  // The system's components this file uses, by their names here: imported from a ui folder
  // (@/components/ui/button, ~/ui/button), each mapped to its file's name.
  const systemTags = new Map();
  for (const statement of source.statements) {
    if (!ts.isImportDeclaration(statement) || !statement.importClause?.namedBindings || !ts.isNamedImports(statement.importClause.namedBindings)) continue;
    const from = /(?:^|\/)ui\/([\w-]+)$/.exec(statement.moduleSpecifier.text)?.[1];
    if (!from || unstyled.has(from)) continue;
    for (const element of statement.importClause.namedBindings.elements) {
      if (!element.isTypeOnly) systemTags.set(element.name.text, { stem: from, part: (element.propertyName ?? element.name).text });
    }
  }
  /** Every class written in an attribute's value: strings, template text, cn() and ternary arguments. */
  const classesIn = (initializer) => {
    const found = [];
    const take = (n) => {
      if (ts.isStringLiteral(n) || ts.isNoSubstitutionTemplateLiteral(n)) found.push(...n.text.split(/\s+/).filter(Boolean));
      else if (ts.isTemplateExpression(n)) {
        found.push(...n.head.text.split(/\s+/).filter(Boolean));
        for (const span of n.templateSpans) {
          take(span.expression);
          found.push(...span.literal.text.split(/\s+/).filter(Boolean));
        }
      } else ts.forEachChild(n, take);
    };
    take(initializer);
    return found;
  };
  const attr = (node, name) => attrsOf(node).find((a) => a.name.getText(source) === name);
  const literal = (a) => a?.initializer && (ts.isStringLiteral(a.initializer) ? a.initializer.text : ts.isJsxExpression(a.initializer) && a.initializer.expression && ts.isStringLiteral(a.initializer.expression) ? a.initializer.expression.text : null);

  // Rule 23: primary buttons, each with the function that renders it and whether it shows only sometimes.
  const primaries = [];
  const placeOf = (node) => {
    let guarded = false;
    let group = null;
    for (let n = node, parent = node.parent; parent; n = parent, parent = parent.parent) {
      // A Button group's parts are one control (a split button), so its primaries count once.
      if (!group && ts.isJsxElement(parent) && systemTags.get(tagOf(parent))?.stem === "button-group") group = parent;
      if (ts.isConditionalExpression(parent) && n !== parent.condition) return { guarded: "either", fn: null };
      if (ts.isBinaryExpression(parent) && n === parent.right && [ts.SyntaxKind.AmpersandAmpersandToken, ts.SyntaxKind.BarBarToken, ts.SyntaxKind.QuestionQuestionToken].includes(parent.operatorToken.kind)) guarded = true;
      if (ts.isIfStatement(parent) || ts.isCaseClause(parent) || ts.isDefaultClause(parent)) guarded = true;
      if (ts.isArrowFunction(parent) || ts.isFunctionExpression(parent) || ts.isFunctionDeclaration(parent) || ts.isMethodDeclaration(parent)) {
        const call = parent.parent;
        const listed = call && ts.isCallExpression(call) && ts.isPropertyAccessExpression(call.expression) && ["map", "flatMap"].includes(call.expression.name.text);
        return { guarded, fn: parent, listed, group };
      }
    }
    return { guarded, fn: source, group };
  };

  // Rule 24: a click or a choice whose handler only navigates.
  const onlyNavigates = (a) => {
    const value = a?.initializer && ts.isJsxExpression(a.initializer) ? a.initializer.expression : null;
    if (!value || !(ts.isArrowFunction(value) || ts.isFunctionExpression(value))) return false;
    let body = value.body;
    if (ts.isBlock(body)) {
      if (body.statements.length !== 1 || !ts.isExpressionStatement(body.statements[0])) return false;
      body = body.statements[0].expression;
    }
    while (ts.isAwaitExpression(body) || ts.isVoidExpression(body) || ts.isParenthesizedExpression(body)) body = body.expression;
    if (ts.isCallExpression(body)) return navigationCall.test(body.expression.getText(source));
    if (ts.isBinaryExpression(body) && body.operatorToken.kind === ts.SyntaxKind.EqualsToken) return navigationAssign.test(body.left.getText(source));
    return false;
  };

  const visit = (node, tone, inLinkCard) => {
    if (ts.isJsxElement(node) || ts.isJsxSelfClosingElement(node)) {
      tone = toneOf(node) ?? tone;
      const tag = tagOf(node);
      const { stem, part } = systemTags.get(tag) ?? {};
      if (!strict && stem) {
        const className = attr(node, "className");
        if (className?.initializer) {
          for (const cls of classesIn(className.initializer)) {
            const advice = restyleOf(cls, stem, part);
            if (advice) {
              found.push([className.getStart(source), 22, `${cls} restyles the <${tag}> (${stem}.tsx): its className is for placement (margin, and flex or grid placement); ${advice}`, cls]);
            }
          }
        }
        if (stem === "button" && literal(attr(node, "variant")) === "primary") primaries.push({ node, ...placeOf(node) });
      }
      if (!strict) {
        for (const name of ["onClick", "onSelect"]) {
          const handler = attr(node, name);
          if (onlyNavigates(handler)) {
            found.push([handler.getStart(source), 24, `<${tag}> navigates from ${name}; give it href so it's a real link (it opens in a new tab and shows where it goes). Button, menu items and cards take href`, name]);
          }
        }
      }
      if (tag === "Kbd" && (tone === "tertiary" || tone === "disabled")) {
        found.push([node.getStart(source), 17, `a <Kbd> in text-fg-${tone} drops below 4.5:1 on the key's fill; keep the text around keys secondary or brighter`, "<Kbd"]);
      }
      if (inLinkCard && (clickable.has(tag) || hasAttr(node, "href") || hasAttr(node, "onClick"))) {
        found.push([node.getStart(source), 18, `<${tag}> inside a link card; one link can't contain another, so use a plain <Card> for a card with actions`, `<${tag}`]);
      }
      if (tag === "Table" && !hasAttr(node, "aria-label") && !hasAttr(node, "aria-labelledby") && !contains(node, "TableCaption")) {
        found.push([node.getStart(source), 19, "a <Table> without a name; add a <TableCaption> (hidden if a heading already names it) or an aria-label", "<Table"]);
      }
      if (tag === "Card" && hasAttr(node, "href")) inLinkCard = true;
    }
    ts.forEachChild(node, (child) => visit(child, tone, inLinkCard));
  };
  visit(source, null, false);

  // Rule 23: one primary per view. In a list it's repeated on every row; in one component, a
  // second primary that always shows (or shows beside the first) is a second main action. A
  // primary in one branch of a choice (a ? b : c) stands in for the other, so it isn't counted.
  const primaryMessage = "a second primary button in this view; one primary marks the one main action, so make the others secondary (the default) or ghost";
  const byView = new Map();
  for (const p of primaries) {
    if (p.listed) {
      found.push([p.node.getStart(source), 23, "a primary button in a list repeats it on every row; one primary marks the view's one main action, so make these secondary or ghost", 'variant="primary"']);
      continue;
    }
    if (p.guarded === "either") continue;
    byView.set(p.fn, [...(byView.get(p.fn) ?? []), p]);
  }
  for (const all of byView.values()) {
    const list = all.filter((p, i) => !p.group || all.findIndex((q) => q.group === p.group) === i);
    if (list.length < 2 || !list.some((p) => !p.guarded)) continue;
    for (const p of list.slice(1)) found.push([p.node.getStart(source), 23, primaryMessage, 'variant="primary"']);
  }
  return found;
}

/**
 * Rule 21: where the project has the system's component, product code uses it rather than the raw
 * element it replaces, which skips the component's look, behaviour and accessibility. Only the
 * elements a component covers whole: a text <input> (not a checkbox, radio or file input, which
 * the system has no component for yet) and a <table>.
 */
const rawInputTypes = new Set(["text", "email", "password", "search", "tel", "url", "number"]);
function rawElementProblems(code, components) {
  const found = [];
  if (components.has("table")) {
    for (const m of code.matchAll(/<table\b/g)) found.push([m.index, "a raw <table>; use the system's Table and its parts (Table, TableCaption, TableHeader, TableBody, TableRow, TableHead, TableCell)", m[0]]);
  }
  if (components.has("input")) {
    for (const m of code.matchAll(/<input\b[^>]*>/g)) {
      // A type written as a string; with none it's text. A type worked out in code can't be read here.
      const type = /\btype\s*=\s*(?:\{\s*)?["'`]([\w-]+)["'`]/.exec(m[0])?.[1] ?? (/\btype\s*=/.test(m[0]) ? null : "text");
      if (type && rawInputTypes.has(type)) found.push([m.index, "a raw text <input>; use the system's Input, inside a Field with a FieldLabel", "<input"]);
    }
  }
  return found;
}

/** The files morph-ds puts in a project's lib folder, by name: the system's own, which a project's check leaves out (registry:test holds this to the registry). */
export const systemLibFiles = ["cn", "motion", "motion-tokens", "anchor", "overlays", "highlight", "package-manager"];

/** Blanks out comments but keeps offsets, so reported line numbers stay right. */
export const blank = (s) => s.replace(/\/\*[\s\S]*?\*\/|(?<!:)\/\/.*$/gm, (m) => m.replace(/[^\n]/g, " "));

/**
 * The section of a guide that explains a problem, so the check can point to it: { guide, section },
 * guide being the component's file name ("table"), or null for the system's own names, which every
 * guide sums up in "The system around it". null when the message alone says it: those rules
 * belong to no component, and no guide says more. The guides build proves each link lands on a
 * section that names the rule.
 */
export function guideOf({ rule, message }) {
  if ([3, 7, 8, 11, 12].includes(rule)) return { guide: null, section: "the-system-around-it" };
  if (rule === 10) return { guide: "button", section: "rules" };
  if (rule === 17) return { guide: "kbd", section: "rules" };
  if (rule === 18) return { guide: "card", section: "rules" };
  if (rule === 19) return { guide: "table", section: "rules" };
  if (rule === 21) return { guide: /<table>/.test(message) ? "table" : "input", section: "rules" };
  // Rule 22 names the component's file: its own guide says what its className may hold.
  if (rule === 22) return { guide: /\(([\w-]+)\.tsx\)/.exec(message)?.[1] ?? null, section: "rules" };
  if (rule === 23 || rule === 24) return { guide: "button", section: "rules" };
  return null;
}

/** The motion durations a theme defines (--duration-150: …), as the steps rule 13 allows. */
export const durationsIn = (css) => new Set([...css.matchAll(/--duration-(\d+)\s*:/g)].map((m) => m[1]));

/**
 * Every rule that reads one file, as { line, rule, message, snippet }.
 *   strict      the system's own components: every rule (otherwise product code's)
 *   cssImports  may import a stylesheet (an app's root layout or entry does)
 *   next        a Next.js app: a file importing motion/react must be a client component
 *   ts          TypeScript's module, for rules 17 to 19 and 22 to 24 (skipped without it)
 *   role        "icon" for the Icon primitive, "motion-root" for MotionRoot, "docs" for a write-up
 *   components  the system's components the project has, by file name ("table", "input"): rule 21
 */
export function checkSource(text, { file, durations, strict = false, cssImports = true, next = false, ts = null, role = null, components = new Set() }) {
  const found = [];
  const code = blank(text);
  const lineOf = (index) => code.slice(0, index).split("\n").length;
  const report = (rule, message, index, snippet) => found.push({ line: lineOf(index), rule, message, snippet: snippet.trim().slice(0, 60) });

  for (const { rule, message, re, exceptMotionRoot } of patternChecks) {
    if (exceptMotionRoot && role === "motion-root") continue;
    for (const m of code.matchAll(re)) report(rule, message, m.index, m[0]);
  }
  if (strict) {
    for (const { message, re } of strictMotionChecks) {
      for (const m of code.matchAll(re)) report(13, message, m.index, m[0]);
    }
  }

  // Rule 10: an <Icon> sizes itself from its line (or its size prop) and draws the
  // system's stroke, so neither is set by hand.
  for (const m of code.matchAll(/<Icon\b[^>]*>/g)) {
    const tag = m[0];
    const prop = /\b(strokeWidth|absoluteStrokeWidth|nonScalingStroke|width|height)\s*=/.exec(tag);
    if (prop) report(10, `${prop[1]} on <Icon>; the system sets the stroke, and size="..." sets a standalone size`, m.index, prop[0]);
    const classes = /className=(?:"([^"]*)"|'([^']*)'|\{[^}]*\})/.exec(tag);
    const list = classes ? (classes[1] ?? classes[2] ?? classes[0]) : "";
    const sized = /(?:^|[\s"'`:])(-?(?:size|w|h|min-w|min-h|max-w|max-h)-[^\s"'`]+|icon(?:-[\w]+)?)(?=[\s"'`]|$)/.exec(list);
    if (sized) report(10, `${sized[1]} sizes an <Icon> by hand; beside text leave size out, standing alone use size="sm" to "2xl"`, m.index, sized[1]);
  }

  if (ts && /\.[jt]sx?$/.test(file)) {
    for (const [index, rule, message, snippet] of treeProblems(ts, file, code, strict)) report(rule, message, index, snippet);
  }

  // The system's components are built from these elements; product code uses the components.
  if (!strict) for (const [index, message, snippet] of rawElementProblems(code, components)) report(21, message, index, snippet);

  // Rule 20: interactive patterns come from Base UI. A component that gives an element an
  // ARIA widget role, or opens an overlay of its own, is built on the matching Base UI part,
  // which brings the keyboard, focus and screen reader behaviour the pattern needs.
  if (strict && file.endsWith(".tsx") && !/from\s+["']@base-ui\/react\//.test(code)) {
    const widget = /role=[{"'\s]*["'](menu|menubar|menuitem\w*|dialog|alertdialog|tooltip|radiogroup|radio|tablist|tab|tabpanel|listbox|option|combobox|slider|switch|tree|treeitem|treegrid|grid)["']/;
    const overlay = /\b(?:showPopover|showModal|createPortal)\s*\(|\bpopover=/;
    const m = widget.exec(code) ?? overlay.exec(code);
    if (m) report(20, "an interactive pattern (an ARIA widget role, or an overlay of its own) is built on its Base UI part, imported from @base-ui/react/<component>", m.index, m[0]);
  }

  for (const m of code.matchAll(/[^\s"'`{}()<>=,;]+/g)) {
    if (code[m.index + m[0].length] === "=") continue; // a JSX prop name such as transition=, not a class
    const problem = tokenProblems(m[0], strict, durations);
    if (problem) report(problem[0], problem[1], m.index, m[0]);
  }

  // A write-up's own imports sit above its export; the imports inside its example code are product
  // code's, checked as such where the guides build writes the examples (lib/generated/guide-examples).
  const ownImports = role === "docs" ? code.slice(0, Math.max(0, code.search(/^export /m))) : code;
  for (const m of ownImports.matchAll(/^\s*import\s+(type\s+)?(?:([^"']*?)\s+from\s+)?["']([^"']+)["']/gm)) {
    const [, typeOnly, clause = "", spec] = m;
    if (/\.css$/.test(spec)) {
      if (!cssImports) report(4, "CSS import; styles live in tokens and utility classes", m.index, spec);
    } else if (/^framer-motion(\/|$)/.test(spec)) {
      report(4, 'framer-motion is Motion\'s old name; import from "motion/react"', m.index, spec);
    } else if (strict && !allowedImport(spec, typeOnly, role === "docs")) {
      report(4, "components/ui may import only react, react-dom, lucide-react, motion/react, @/lib/cn, @/lib/motion, @/lib/anchor, @/lib/overlays, @/lib/highlight, @/lib/package-manager, @base-ui/react/<component> and other @/components/ui files (a .docs.ts file may also import type from @/lib/docs)", m.index, spec);
    }
    // Motion's React API runs on the client, so in a Next.js app its importers must be client components.
    if (next && spec === "motion/react" && !/^\s*["']use client["']/.test(code)) {
      report(4, 'a file importing "motion/react" must start with "use client"', m.index, spec);
    }

    // Rule 10: an icon imported from lucide-react must be rendered through <Icon>, or handed
    // to a component as an element (icon={<Download />}, icon: <Download />), which then
    // sizes and strokes it the same way.
    if (spec === "lucide-react" && !typeOnly && role !== "icon") {
      const names = (clause.match(/\{([^}]*)\}/)?.[1] ?? "")
        .split(",")
        .map((n) => n.trim())
        .filter((n) => n && !n.startsWith("type "))
        .map((n) => n.split(/\s+as\s+/).pop());
      for (const name of names) {
        for (const use of code.matchAll(new RegExp(`<${name}\\b`, "g"))) {
          // Handed over directly, or as one side of a choice: icon={open ? <ChevronUp /> : <ChevronDown />}, icon={busy && <Loader />}.
          const before = code.slice(Math.max(0, use.index - 120), use.index);
          const prop = String.raw`\b(icon|iconEnd)(=\{|:)`;
          if (new RegExp(`${prop}\\s*$`).test(before) || new RegExp(`${prop}[^{}<>]*(\\?|&&|\\|\\|)\\s*\\(?\\s*$`).test(before) || new RegExp(`${prop}[^{}<>]*\\?\\s*<\\w+\\s*\\/>\\s*:\\s*\\(?\\s*$`).test(before))
            continue;
          report(10, `render icons as <Icon icon={${name}} />, or hand them to a component as icon={<${name} />}, so size, stroke and labelling stay consistent`, use.index, `<${name}`);
        }
      }
    }
  }
  return found;
}

/** Rule 14: the reduced-motion policy is set once, at the root of the app; null when the root layout does. */
export const rootLayoutProblem = (text) =>
  /<MotionRoot\b/.test(blank(text)) ? null : "rule 14: the root layout must wrap the app in <MotionRoot> so reduced motion applies everywhere";
