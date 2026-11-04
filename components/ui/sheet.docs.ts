import type { ComponentDocs } from "@/lib/docs";

export const sheetDocs: ComponentDocs = {
  name: "Sheet",
  summary: "A panel that slides in from the edge of the screen for a task that needs room.",
  use: [
    "Editing something, its full details, filters or settings: a task that belongs to this page but needs room.",
    "Parts follow shadcn's names: Sheet, SheetTrigger around one Button, SheetContent, SheetHeader, SheetTitle, SheetDescription, SheetFooter, SheetClose.",
    'SheetContent takes side ("right" by default, "left", "top", "bottom") and size for left and right sheets: sm 320, md 480 (default), lg 640.',
    "On phones it's always a bottom sheet, which can be dragged down to close.",
  ],
  instead: [
    { when: "A quick decision or confirmation", use: "a dialog (planned)" },
    { when: "Going somewhere", use: "a page" },
    { when: "Something kept beside the work all the time", use: "a docked panel in the app shell (planned)" },
    { when: "A short message", use: "Toast" },
  ],
  motion: {
    feeling: "Arrives from its edge with purpose, settles without a bounce, and leaves quicker than it came.",
    moves: [
      { part: "sheet", trigger: "opening", change: "slides in from its edge on a spring, fading in as it starts", role: "sheet" },
      { part: "the page behind", trigger: "opening and closing", change: "dims under the scrim, and back", role: "scrim" },
      { part: "content", trigger: "opening", change: "arrives with the sheet, all at once: a form is ready when the sheet lands", role: "none" },
      { part: "sheet", trigger: "Esc, close, Cancel or a click on the dimmed page", change: "slides back to its edge", role: "sheet" },
      { part: "bottom sheet", trigger: "dragging its handle or header", change: "follows the finger; past a quarter of its height or flicked it closes, otherwise springs back", role: "layout" },
    ],
    reduced: "It fades in and out where it rests; the scrim still fades.",
    donts: [
      "Don't stagger the content: people act on a sheet's content straight away.",
      "Don't float it away from the edge: floating sheets are a morph treatment, not the base.",
    ],
  },
  keyboard: [
    { keys: ["Enter"], does: "On the trigger, opens the sheet; focus moves to its first field or control." },
    { keys: ["Tab"], does: "Moves through the sheet; the page behind can't be reached while it's open." },
    { keys: ["Esc"], does: "Closes it; focus returns to what opened it." },
  ],
  accessibility: [
    "Modal, on Base UI's Dialog: the page behind is blocked and hidden from screen readers; it's named by SheetTitle and described by SheetDescription.",
    "Focus moves to the first field or control (an element marked data-autofocus wins; opened by touch, the sheet itself), and returns to the trigger on closing.",
    "Menus and tooltips opened inside it sit above it; toasts render inside its layer while it's open, so their buttons still work, and move out of its way.",
    "The page behind doesn't scroll while it's open.",
  ],
  rules: [
    { rule: "Every sheet has a SheetTitle, even when it's visually obvious." },
    { rule: "Put the actions in SheetFooter, the main one last; Cancel wraps in SheetClose." },
    { rule: "One sheet at a time: don't open a sheet from a sheet." },
  ],
  related: [
    { name: "Toast", when: "Moves inside and out of its way while it's open" },
    { name: "Menu", when: "Opens above it from inside" },
    { name: "Button", when: "The trigger and the footer's actions" },
  ],
  morph: ["Flush or floating (inset from the edges, with round corners)", "Scrim strength", "The page behind shrinking slightly", "Bounce on arrival"],
};
