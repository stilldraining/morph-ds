import type { ComponentDocs } from "@/lib/docs";

export const dropdownMenuDocs: ComponentDocs = {
  name: "Menu",
  summary: "A list of actions or choices that opens from one Button.",
  use: [
    "Actions on one thing (Edit, Share, Delete), or a few settings for a view (ticks, a sort order).",
    "Parts follow shadcn's names: DropdownMenu, DropdownMenuTrigger around one Button, DropdownMenuContent, then items, labels, separators, ticks, radios and submenus.",
    'Item details use the system\'s words: icon, shortcut (keys as for Kbd: ["mod", "E"]) and variant="danger".',
    'An item that goes somewhere takes href (and target="_blank" for a new tab): it\'s a real link, and closes the menu like any item.',
  ],
  instead: [
    { when: "Navigation the page shows all the time", use: "links" },
    { when: "Choosing a value in a form", use: "a select (planned)" },
    { when: "One or two actions", use: "Buttons, shown directly" },
    { when: "Two to five view options seen at once", use: "Segmented control" },
  ],
  motion: {
    feeling: "Quick to open, quick to read, out of the way the moment you choose.",
    moves: [
      { part: "menu", trigger: "opening", change: "grows out of its trigger: fades in from 96% and 4px toward the trigger, from the side it lands on", role: "reveal" },
      { part: "submenu", trigger: "100ms of pointing, a click, or →", change: "the same, from the side it opens on", role: "reveal" },
      { part: "highlight", trigger: "pointer or arrow keys", change: "on at once, with no fade, so it keeps up with a fast hand", role: "none" },
      { part: "item", trigger: "pressing it", change: "takes the pressed colour while held; on release the menu closes at once", role: "state" },
      { part: "menu", trigger: "choosing, Esc, Tab or a click outside", change: "fades out; an open submenu goes with it", role: "reveal" },
    ],
    reduced: "Menus fade in and out where they rest; nothing grows or moves.",
    donts: [
      "Don't fade the highlight: a trail of half-lit items lags behind a fast hand.",
      "Don't hold the menu open after choosing (a blink, a dim): morph may offer one as a personality.",
    ],
  },
  keyboard: [
    { keys: ["Enter"], does: "On the trigger, opens the menu on its first item (Space and ↓ too; ↑ opens on the last one that can be chosen). On an item, chooses it." },
    { keys: ["↑", "↓"], does: "Move between items, wrapping round. Disabled items can be reached, not chosen." },
    { keys: ["Home"], does: "The first item; End, the last. A letter jumps to the next item starting with it." },
    { keys: ["→"], does: "Opens a submenu on its first item; ← closes it and returns to its item." },
    { keys: ["Space"], does: "Changes a tick or radio and leaves the menu open, so several can be set." },
    { keys: ["Esc"], does: "Closes this level and returns focus to what opened it. Tab closes every level and moves on." },
  ],
  accessibility: [
    "The WAI-ARIA menu button pattern: the trigger says it opens a menu and whether it's open; items are menuitem, menuitemcheckbox or menuitemradio with aria-checked.",
    "A label inside a group names it for screen readers.",
    "Labels are secondary text: tertiary falls below 4.5:1 on surface 4.",
    "Items are 32px with a mouse and grow to 44px on touch screens; a tap opens a submenu.",
  ],
  rules: [
    { rule: "One Button inside DropdownMenuTrigger." },
    { rule: "At least three items; one or two actions are better shown as Buttons." },
    { rule: 'Use variant="danger" for destructive items, with a confirmation elsewhere when it can\'t be undone.' },
    { rule: "A shortcut shown in a menu must also work outside it; the menu only shows it." },
  ],
  related: [
    { name: "Button", when: "The trigger, and actions that don't need a menu" },
    { name: "Kbd", when: "The shortcuts beside items" },
    { name: "Breadcrumb", when: "Will fold long trails into a Menu" },
  ],
  morph: ["Highlight at once, fading or sliding", "Blink or dim on choosing", "Inset and item height", "Bounce on opening"],
};
