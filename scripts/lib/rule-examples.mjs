// The docs' Rules page, rule by rule: a short title, the reason in a sentence or two, and one line of
// product code that breaks it. The rule's text itself is llms.txt's; what the check says about the
// example, whether product code is checked, whether it needs the project's TypeScript and the guide
// section it points to are not written here: scripts/build-docs.mjs runs morph-ds's own check on each
// example and records what it finds (lib/generated/rules.json). It fails when a rule has no entry
// here, or when an example stops breaking its rule, so the page can't fall behind the check.

/** The page's sections, in order, each with the rules it holds. Every rule is in one. */
export const ruleGroups = [
  { id: "colour", title: "Colour and depth", rules: [1, 2, 3, 5, 11] },
  { id: "layout", title: "Space, size and layers", rules: [7, 8, 9, 15, 16] },
  { id: "type", title: "Type and icons", rules: [10, 12, 17] },
  { id: "motion", title: "Motion", rules: [13, 14] },
  { id: "components", title: "Components", rules: [4, 6, 18, 19, 20, 21, 22, 23, 24] },
];

export const ruleExamples = {
  1: {
    title: "No pure black",
    reason: "The canvas is the darkest level, and every surface steps up from it. Pure black would sit below the canvas, where depth has nowhere to go.",
    example: `<div className="bg-[#000000]" />`,
  },
  2: {
    title: "Shadows from the depth channel",
    reason: "Every shadow comes from four levels, so depth reads the same everywhere. Edges are lines, so they don't compete with shadows.",
    example: `<div className="shadow-lg" />`,
  },
  3: {
    title: "Colours from tokens",
    reason: "A colour typed in place skips the contrast checks, and stays put when the theme changes.",
    example: `<p className="text-red-500">Error</p>`,
  },
  4: {
    title: "Imports the system can follow",
    reason: "framer-motion is Motion's old name: importing it beside motion/react ships Motion twice. Inside the system's components, imports are kept to a short list, so each installs on its own.",
    example: `import { motion } from "framer-motion";`,
  },
  5: {
    title: "Dark only",
    reason: "The system has one theme, measured for contrast on every surface. A dark: variant points at a theme that doesn't exist.",
    example: `<div className="bg-surface-1 dark:bg-surface-2" />`,
  },
  6: {
    title: "Clicks on buttons and links",
    reason: "Only a button or a link comes with the keyboard, focus and screen reader behaviour a click needs.",
    example: `<div onClick={open}>Open</div>`,
  },
  7: {
    title: "Spacing on the 4px grid",
    reason: "Spacing from the roles and the grid's steps keeps the rhythm the same across screens. A one-off value drifts.",
    example: `<div className="p-[13px]" />`,
  },
  8: {
    title: "Corners by role",
    reason: "A role says what the corner belongs to, so a style can change every card's corners at once.",
    example: `<div className="rounded-lg" />`,
  },
  9: {
    title: "Layers by name",
    reason: "Numbers collide: a menu at 50 hides under a sticky bar at 60. Names keep the stacking order in one place.",
    example: `<div className="z-50" />`,
  },
  10: {
    title: "Icons through Icon",
    reason: "Icon sizes itself from the text beside it and draws the system's stroke, so icons line up wherever they sit.",
    example: `<Icon icon={Download} className="size-4" />`,
  },
  11: {
    title: "Colours in their role",
    reason: "Each colour is measured for one job. Text colours are checked against fills, and fills are checked behind text.",
    example: `<p className="text-brand">New</p>`,
  },
  12: {
    title: "Type from the system",
    reason: "Roles and size steps keep line heights on the 4px grid. A size typed in place breaks the rhythm.",
    example: `<p className="text-[17px]">Total</p>`,
  },
  13: {
    title: "Motion from the system",
    reason: "Durations and curves from the system make one product feel like one, and reduced motion can find them.",
    example: `<div className="duration-[400ms]" />`,
  },
  14: {
    title: "Motion that stays cheap",
    reason: "Animating every property animates layout too, which stutters. Reduced motion is set once at the root, so the in-app setting reaches everything.",
    example: `<div className="transition-all" />`,
  },
  15: {
    title: "Components answer to their container",
    reason: "A component can sit in a sidebar or fill a page. Answering to its container fits both; product pages may still answer to the screen.",
    example: `<div className="md:flex" />`,
  },
  16: {
    title: "Sizes from the system",
    reason: "A phone's address bar makes the screen's height taller than what shows, and a fixed pixel size breaks at the next width.",
    example: `<div className="h-screen" />`,
  },
  17: {
    title: "Keys stay readable",
    reason: "A key's fill lowers the contrast of tertiary text below 4.5:1.",
    example: `<p className="text-fg-tertiary">Press <Kbd>K</Kbd></p>`,
  },
  18: {
    title: "A link card is one link",
    reason: "A link can't hold another link or a button: neither a click nor a screen reader can tell which one was meant.",
    example: `<Card href="/a"><Button>Edit</Button></Card>`,
  },
  19: {
    title: "Every table has a name",
    reason: "A screen reader announces a table by its name. Without one, it's just a table.",
    example: `<Table><TableBody /></Table>`,
  },
  20: {
    title: "Patterns from Base UI",
    reason: "Menus, dialogs and tabs need keyboard, focus and screen reader behaviour that's easy to get wrong. Base UI brings it.",
    example: `<div role="menu" />`,
  },
  21: {
    title: "The component, not the raw element",
    reason: "The component brings the label, the states and the checks the raw element doesn't.",
    example: `<input type="email" />`,
  },
  22: {
    title: "className places, props style",
    reason: "A component's look comes from its props, so a change to the system reaches it. A colour in className would hold the old look.",
    example: `<Button className="bg-surface-2">Save</Button>`,
  },
  23: {
    title: "One primary button per view",
    reason: "The primary button marks the one main action. Two make the reader choose.",
    example: `<><Button variant="primary">Save</Button><Button variant="primary">Send</Button></>`,
  },
  24: {
    title: "Navigation is a link",
    reason: "A link opens in a new tab and shows where it goes. A click handler that navigates does neither.",
    example: `<Button onClick={() => router.push("/settings")}>Settings</Button>`,
  },
};
