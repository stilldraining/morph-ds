// What each stage's component does in use, beyond its dock: the motions its docs declare
// (motion.moves), played with a real pointer and keys. Each step is a name, the actions that set
// it up (not judged), and the actions that make the change (judged). `instant` lists what the
// docs say happens at once, so the rules don't flag it. A step with `undo` is also played undone
// 120ms in, before it settles ("Everything can be interrupted").
//
// Every `allow` entry says why (`because`): a declared move or an owner's decision, never a flag to
// silence. New entries are shown to the owner.
//
// `phone` lists the steps played instead on a 390px touch screen (audit.mjs --phone).
//
// A target is found as in sampler.js: { within: "component" | "layer" | "dock" | "rail", sel, text, label, nth }.
const comp = (sel, more = {}) => ({ within: "component", sel, ...more });
const layer = (sel, more = {}) => ({ within: "layer", sel, ...more });

export const live = {
  button: {
    // Declared: the spinner turns while loading, reduced motion or not.
    allow: [
      { rule: "reduced", what: /^icon in button/, change: /Loading/, because: "declared: the spinner turns while loading, reduced motion or not" },
      { rule: "reshape", what: /^(icon|text) /, change: /Loading/, because: "declared: the label gives way to the spinner" },
      // Declared: pressing shrinks it to 97%, so its edges move inside its own box.
      { rule: "beyond", what: /^button$/, change: /press/, because: "declared: pressing shrinks it to 97%" },
    ],
    steps: [
      { name: "point at it", act: [{ hover: comp("button") }], undo: [{ leave: true }] },
      { name: "stop pointing", setup: [{ hover: comp("button") }], act: [{ leave: true }] },
      { name: "press and release", setup: [{ hover: comp("button") }], act: [{ down: true }, { wait: 150 }, { up: true }] },
    ],
  },
  "button-group": {
    steps: [
      { name: "point at a part", act: [{ hover: comp("button", { nth: 0 }) }], undo: [{ leave: true }] },
      { name: "move to the next part", setup: [{ hover: comp("button", { nth: 0 }) }], act: [{ hover: comp("button", { nth: 1 }) }] },
      { name: "press and release a part", setup: [{ hover: comp("button", { nth: 0 }) }], act: [{ down: true }, { wait: 150 }, { up: true }] },
    ],
  },
  card: {
    steps: [
      { name: "point at it", act: [{ hover: comp("a") }], undo: [{ leave: true }] },
      { name: "press and release", setup: [{ hover: comp("a") }], act: [{ down: true }, { wait: 150 }, { up: true }] },
      { name: "stop pointing", setup: [{ hover: comp("a") }], act: [{ leave: true }] },
    ],
  },
  breadcrumb: {
    steps: [
      { name: "point at a link", act: [{ hover: comp("a", { nth: 0 }) }], undo: [{ leave: true }] },
      { name: "stop pointing", setup: [{ hover: comp("a", { nth: 0 }) }], act: [{ leave: true }] },
    ],
  },
  "segmented-control": {
    // Under reduced motion the pill jumps to the new choice, by design.
    allow: [
      { rule: "pop", what: /fill/, change: /choose|State|reversed/, reduced: true, because: "declared: under reduced motion the pill jumps to the new choice" },
    ],
    steps: [
      { name: "choose the second option", act: [{ click: comp("[role=radio]", { nth: 1 }) }], undo: [{ click: comp("[role=radio]", { nth: 0 }) }] },
      { name: "choose the last option", setup: [{ click: comp("[role=radio]", { nth: 0 }) }], act: [{ click: comp("[role=radio]", { nth: -1 }) }] },
      { name: "point at an option", act: [{ hover: comp("[role=radio]:not([aria-checked=true])", { nth: 0 }) }] },
    ],
  },
  input: {
    instant: [/input/],
    steps: [
      { name: "point at it", act: [{ hover: comp("input") }] },
      { name: "click into it", act: [{ click: comp("input") }] },
      { name: "type in it", setup: [{ click: comp("input") }], act: [{ type: "hello" }] },
    ],
  },
  field: {
    instant: [/input/],
    steps: [
      { name: "leave it empty: the error arrives", setup: [{ click: comp("input") }], act: [{ key: "Tab" }] },
      {
        name: "fix it: the error goes",
        setup: [{ click: comp("input") }, { key: "Tab" }, { wait: 900 }, { click: comp("input") }],
        act: [{ type: "ada@example.org" }],
      },
    ],
  },
  tooltip: {
    keepLayers: true,
    steps: [
      { name: "point at the button: the tooltip arrives", act: [{ hover: comp("button") }, { wait: 620 }], undo: [{ leave: true }] },
      { name: "stop pointing: the tooltip goes", setup: [{ hover: comp("button") }, { wait: 900 }], act: [{ leave: true }] },
    ],
  },
  "dropdown-menu": {
    keepLayers: true,
    instant: [/menuitem/],
    steps: [
      { name: "open the menu", act: [{ click: comp("button[aria-haspopup]") }], undo: [{ key: "Escape" }] },
      {
        name: "open it from the keyboard",
        setup: [{ click: comp("button[aria-haspopup]") }, { wait: 600 }, { key: "Escape" }, { wait: 600 }],
        act: [{ key: "Enter" }],
      },
      {
        name: "move down its items",
        setup: [{ click: comp("button[aria-haspopup]") }, { wait: 600 }],
        act: [{ hover: layer("[role=menuitem]", { nth: 0 }) }, { wait: 120 }, { hover: layer("[role=menuitem]", { nth: 1 }) }],
      },
      { name: "close it with Esc", setup: [{ click: comp("button[aria-haspopup]") }, { wait: 600 }], act: [{ key: "Escape" }] },
      { name: "choose an item", setup: [{ click: comp("button[aria-haspopup]") }, { wait: 600 }], act: [{ click: layer("[role=menuitem]", { nth: 0 }) }] },
    ],
  },
  toast: {
    // Declared: toasts behind step back 5% smaller and their words fade, leaving the card's edge.
    // Only the words may fade early or show briefly; only the stack's cards may change size.
    allow: [
      {
        rule: "early",
        what: /^(text|icon)\b.* in dialog/,
        change: /arrive|stack|fans/,
        because: "declared: words of toasts behind fade as the stack steps back",
      },
      {
        rule: "flash",
        change: /arrive|stack|fans/,
        what: /^(text|icon|button)\b.* in (dialog|button)/,
        because: "declared: the content of toasts behind (words, close button) fades as the stack steps back",
      },
      {
        rule: "reshape",
        what: /^(dialog|div|text|icon|button)\b.* in dialog|^dialog\[dialog\]/,
        change: /stack|arrive/,
        // Each toast behind steps back 5%; the third is 10% smaller.
        upTo: 0.11,
        because: "declared: toasts behind step back 5% smaller",
      },
      { rule: "beyond", what: /dialog|button|group|nav/, change: /^drag/, because: "the finger moves it: dragged, the toast follows the pointer" },
      { rule: "reshape", what: /dialog|button|group|nav/, change: /^drag/, because: "dragged away, the toast leaves sideways past the screen's edge" },
      { rule: "reduced", what: /dialog|button|group|nav/, change: /^drag/, because: "the finger moves it, reduced motion or not" },
    ],
    steps: [
      { name: "a toast arrives", act: [{ click: comp("button", { text: "Preview live" }) }] },
      {
        name: "three arrive and stack",
        act: [
          { click: comp("button", { text: "Preview live" }) },
          { wait: 150 },
          { click: comp("button", { text: "Preview live" }) },
          { wait: 150 },
          { click: comp("button", { text: "Preview live" }) },
        ],
      },
      {
        name: "point at the stack: it fans out",
        setup: [
          { click: comp("button", { text: "Preview live" }) },
          { wait: 150 },
          { click: comp("button", { text: "Preview live" }) },
          { wait: 150 },
          { click: comp("button", { text: "Preview live" }) },
          { wait: 800 },
        ],
        act: [{ hover: layer("[data-toast]", { nth: -1 }) }],
        undo: [{ leave: true }],
      },
      {
        name: "drag the newest away",
        setup: [{ click: comp("button", { text: "Preview live" }) }, { wait: 800 }],
        act: [{ drag: layer("[data-toast]", { nth: -1 }), by: { x: 160 } }],
      },
      {
        name: "close the newest",
        setup: [{ click: comp("button", { text: "Preview live" }) }, { wait: 800 }],
        act: [{ click: layer("button", { label: "Close" }) }],
      },
    ],
  },
  sheet: {
    allow: [
      { rule: "beyond", what: /dialog|button|group|nav/, change: /^drag/, because: "the finger moves it: a drag follows the pointer, held back past its rest" },
      { rule: "reduced", what: /dialog|button|group|nav/, change: /^drag/, because: "the finger moves it, reduced motion or not" },
      { rule: "vanish", what: /dialog|button|group|nav/, change: /^drag/, because: "the finger takes the sheet's foot below the screen's edge, and back" },
    ],
    steps: [
      { name: "open the sheet", act: [{ click: comp("button", { text: "Preview live" }) }], undo: [{ key: "Escape" }] },
      { name: "close it with Esc", setup: [{ click: comp("button", { text: "Preview live" }) }, { wait: 1200 }], act: [{ key: "Escape" }] },
      {
        name: "close it with Cancel",
        setup: [{ click: comp("button", { text: "Preview live" }) }, { wait: 1200 }],
        act: [{ click: layer("button", { text: "Cancel" }) }],
      },
    ],
    phone: [
      { name: "open the bottom sheet", act: [{ click: comp("button", { text: "Preview live" }) }], undo: [{ key: "Escape" }] },
      {
        name: "drag it down a little: it springs back",
        setup: [{ click: comp("button", { text: "Preview live" }) }, { wait: 1200 }],
        act: [{ drag: layer("[data-sheet-drag]"), by: { y: 60 } }],
      },
      {
        name: "drag it down far: it closes",
        setup: [{ click: comp("button", { text: "Preview live" }) }, { wait: 1200 }],
        act: [{ drag: layer("[data-sheet-drag]"), by: { y: 320 } }],
      },
    ],
  },
  "code-block": {
    steps: [
      { name: "copy", act: [{ click: comp("button", { label: "Copy code" }) }] },
      { name: "show all", act: [{ click: comp("button", { text: "Show all*" }) }] },
      {
        name: "press Show all twice quickly",
        act: [{ click: comp("button", { text: "Show all*" }) }, { wait: 80 }, { click: comp("button", { text: "Show all*" }) }],
      },
    ],
  },
  "command-line": {
    keepLayers: true,
    steps: [
      { name: "copy", act: [{ click: comp("button", { label: "Copy the command" }) }] },
      { name: "point at the command: its hint", act: [{ hover: comp("code") }, { wait: 700 }] },
    ],
  },
  "install-command": {
    allow: [
      { rule: "pop", what: /fill/, change: /choose|State|reversed/, reduced: true, because: "declared: under reduced motion the pill jumps to the new choice" },
    ],
    steps: [
      {
        name: "choose another package manager",
        act: [{ click: comp("[role=radio]", { nth: 1 }) }],
        setup: [{ click: comp("[role=radio]", { nth: 0 }) }],
        undo: [{ click: comp("[role=radio]", { nth: 0 }) }],
      },
      { name: "choose the last package manager", act: [{ click: comp("[role=radio]", { nth: -1 }) }] },
      { name: "copy", act: [{ click: comp("button", { label: "Copy the command" }) }] },
    ],
  },
  sidebar: {
    allow: [
      {
        rule: "pop",
        what: /in button "(Collapse|Expand) the sidebar"|^button$/,
        change: /Persistent/,
        because: "owner 2026-12-05: Persistent is the app's setting, so the collapse button changes at once",
      },
      // Scrolling moves the places by hand; that step is about the footer's line.
      {
        rule: "vanish",
        what: /^div in nav/,
        change: /^scroll the places/,
        because: "declared: the footer's line shows only while places are hidden under it; scrolled to the end it fades away, and back",
      },
      { rule: "vanish", what: /in (group|button)/, change: /^scroll the places/, because: "scrolling takes places out of view under the footer, by hand" },
      { rule: "flash", what: /in (group|button)/, change: /^scroll the places/, because: "scrolling brings places into view and back, by hand" },
      { rule: "beyond", what: /in (group|button)/, change: /^scroll the places/, because: "scrolling moves the places, by hand" },
      { rule: "reduced", what: /dialog|button|group|nav/, change: /^drag the navigation/, because: "the finger moves it, reduced motion or not" },
    ],
    steps: [
      { name: "point at a place", act: [{ hover: comp("button", { text: "Calendar" }) }], undo: [{ leave: true }] },
      {
        name: "point at a place in the rail: its name",
        setup: [
          { click: { within: "dock", sel: '[role=radiogroup][aria-label="State"] [role=radio]', nth: 1 } },
          { wait: 1200 },
          { click: { within: "dock", sel: '[role=switch][data-toggle="fold"]' } },
          { wait: 1200 },
        ],
        act: [{ hover: comp("button", { label: "Calendar" }) }, { wait: 700 }],
        undo: [{ leave: true }],
      },
      {
        name: "scroll the places: the footer's line",
        setup: [{ hover: comp("button", { text: "Calendar" }) }],
        act: [{ wheel: 400 }, { wait: 300 }, { wheel: -400 }],
      },
      { name: "choose Calendar", act: [{ click: comp("button", { text: "Calendar" }) }], undo: [{ click: comp("button", { text: "Inbox*" }) }] },
      { name: "choose Settings, from Inbox", act: [{ click: comp("button", { text: "Settings" }) }] },
      {
        name: "collapse with its button",
        act: [{ click: comp("button", { label: "Collapse the sidebar" }) }],
        undo: [{ click: comp("button[aria-controls]") }],
      },
      {
        name: "expand with its button",
        setup: [{ click: comp("button", { label: "Collapse the sidebar" }) }, { wait: 1200 }],
        act: [{ click: comp("button", { label: "Expand the sidebar" }) }],
        undo: [{ click: comp("button[aria-controls]") }],
      },
    ],
    phone: [
      { name: "open the navigation", act: [{ click: comp("button", { label: "Open navigation" }) }], undo: [{ key: "Escape" }] },
      {
        name: "choose a place: the navigation closes",
        setup: [{ click: comp("button", { label: "Open navigation" }) }, { wait: 1200 }],
        act: [{ click: layer("button", { text: "Calendar" }) }],
      },
      {
        name: "drag the navigation down: it closes",
        setup: [{ click: comp("button", { label: "Open navigation" }) }, { wait: 1200 }],
        act: [{ drag: layer("[data-sheet-drag]"), by: { y: 320 } }],
      },
    ],
  },
  // Where components meet (app/stages/compose): audit.mjs --url …/stages/compose --only compose-tooltips,…
  "compose-sidebar-sections": {
    uses: ["sidebar"],
    allow: [
      {
        rule: "pop",
        what: /^text\b/,
        change: /collapse/,
        reduced: true,
        because: "declared (Sidebar, reduced motion): the width jumps, and the labels go with it as the rail is reached",
      },
    ],
    steps: [
      {
        name: "choose a section: the line moves to it",
        act: [{ click: comp("a", { text: "Motion" }) }, { wait: 300 }],
        undo: [{ click: comp("a", { text: "Overview" }) }],
      },
      { name: "scroll the page: the line follows", setup: [{ hover: comp("h3", { text: "Overview" }) }], act: [{ wheel: 520 }, { wait: 300 }] },
      { name: "collapse: the sections fold away", act: [{ click: comp("button[aria-controls]") }], undo: [{ click: comp("button[aria-controls]") }] },
    ],
  },
  "compose-attached-code": {
    uses: ["code-block"],
    steps: [{ name: "open it with View code", act: [{ click: comp("button", { text: "View code" }) }] }],
  },
  "compose-tooltips": {
    uses: ["tooltip"],
    keepLayers: true,
    // Declared (tooltip move 3): within the skip window the next tooltip is just there and the one it replaces just goes.
    allow: [
      {
        rule: "pop",
        what: /tooltip/,
        change: /along the row|come back soon/,
        because: "declared: a tooltip taking over from its neighbour shows at once, with no entrance",
      },
      {
        rule: "flash",
        what: /tooltip/,
        change: /along the row/,
        because: "declared: the middle tooltip shows at once as the pointer passes, and goes at once",
      },
    ],
    steps: [
      {
        name: "point along the row: each tooltip takes over at once",
        setup: [{ hover: comp("button", { nth: 0 }) }, { wait: 700 }],
        act: [{ hover: comp("button", { nth: 1 }) }, { wait: 200 }, { hover: comp("button", { nth: 2 }) }],
      },
      {
        name: "leave, and come back soon after",
        setup: [{ hover: comp("button", { nth: 0 }) }, { wait: 700 }],
        act: [{ leave: true }, { wait: 150 }, { hover: comp("button", { nth: 1 }) }],
      },
    ],
  },
  "compose-submenu": {
    uses: ["dropdown-menu"],
    keepLayers: true,
    instant: [/menuitem/],
    steps: [
      {
        name: "open the submenu by pointing",
        setup: [{ click: comp("button[aria-haspopup]") }, { wait: 600 }],
        act: [{ hover: layer("[role=menuitem]", { text: "Share" }) }, { wait: 400 }],
        undo: [{ hover: layer("[role=menuitem]", { text: "Rename" }) }],
      },
      {
        name: "close the menu with its submenu open",
        setup: [{ click: comp("button[aria-haspopup]") }, { wait: 600 }, { hover: layer("[role=menuitem]", { text: "Share" }) }, { wait: 600 }],
        act: [{ key: "Escape" }, { key: "Escape" }],
      },
    ],
  },
  "compose-menu-in-sheet": {
    uses: ["dropdown-menu", "sheet"],
    keepLayers: true,
    instant: [/menuitem/],
    steps: [
      {
        name: "open the menu inside the sheet",
        setup: [{ click: comp("button", { text: "Open sheet" }) }, { wait: 1200 }],
        act: [{ click: layer("button", { text: "Actions" }) }],
        undo: [{ key: "Escape" }],
      },
      {
        name: "close the sheet with its menu open",
        setup: [{ click: comp("button", { text: "Open sheet" }) }, { wait: 1200 }, { click: layer("button", { text: "Actions" }) }, { wait: 600 }],
        act: [{ key: "Escape" }, { wait: 50 }, { key: "Escape" }],
      },
    ],
  },
  "compose-toast-over-sheet": {
    uses: ["toast", "sheet"],
    allow: [{ rule: "early", what: /^(text|icon)\b.* in dialog/, change: /arrives/, because: "declared: words of toasts behind fade as the stack steps back" }],
    steps: [
      {
        name: "a toast arrives over the sheet",
        setup: [{ click: comp("button", { text: "Open sheet" }) }, { wait: 1200 }],
        act: [{ click: layer("button", { text: "Save" }) }],
      },
      {
        name: "close the sheet with a toast showing",
        setup: [{ click: comp("button", { text: "Open sheet" }) }, { wait: 1200 }, { click: layer("button", { text: "Save" }) }, { wait: 800 }],
        act: [{ key: "Escape" }],
      },
    ],
  },
  // Still components: their write-ups declare no moves; their dock changes are still played.
  code: { because: "nothing moves: inline code has no motion of its own", steps: [] },
  kbd: { because: "nothing moves: a key cap has no motion of its own", steps: [] },
  table: { because: "nothing moves: rows change colour only on the state role, which the dock's states play", steps: [] },
  steps: { because: "nothing moves: a list of steps has no motion of its own", steps: [] },
};
