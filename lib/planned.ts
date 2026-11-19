import type { PlannedComponent } from "@/lib/docs";

/*
 * The components the system will have but doesn't yet. The set follows shadcn/ui's, by its names,
 * because agents already know them (the owner's call, 2026-11-06), plus a few of the system's own.
 * Each says what to use until it exists, so an agent asked for one builds with today's components
 * instead of inventing its own. They join the catalogue (public/r/catalog.json) beside the real
 * ones; a write-up's `instead` names them by name, and the guides build fails on a "planned" thing
 * that isn't here. When one is built, its entry moves into its own write-up,
 * components/ui/<name>.docs.ts.
 */
export const planned: PlannedComponent[] = [
  {
    name: "Accordion",
    summary: "Sections that open and close in place, one or several at a time.",
    aliases: ["expandable sections", "disclosure group", "FAQ"],
    jobs: ["show a long page as sections people open one at a time", "list questions and answers"],
    until: "each section's heading as a ghost Button with aria-expanded that shows and hides its content",
  },
  {
    name: "Alert",
    summary: "A message that stays in the content while it's true: a trial ending, an outage, a problem with a form.",
    aliases: ["banner", "callout", "notice", "inline message"],
    jobs: ["say something that stays true for a while", "explain what's wrong above a form"],
    until: "a Card at the top of the content",
  },
  {
    name: "Alert dialog",
    summary: "A dialog that asks to confirm an action that can't be undone.",
    aliases: ["confirm dialog", "confirmation", "are you sure"],
    jobs: ["confirm a destructive action", "ask before deleting something"],
    until: "ask in place where the action is (the Button guide shows how)",
  },
  {
    name: "Aspect ratio",
    summary: "Media kept to a fixed shape as it resizes.",
    aliases: ["ratio box", "media frame"],
    jobs: ["keep an image or a video at 16:9 as the page resizes"],
    until: "Tailwind's aspect-video or aspect-square on the element",
  },
  {
    name: "Attachment",
    summary: "A file attached to a message or a form: its name, its size and a way to remove it.",
    aliases: ["file attachment", "uploaded file", "file chip"],
    jobs: ["show the files attached to a message"],
    until: "the file's name and size in text, with a ghost icon Button to remove it",
  },
  {
    name: "Avatar",
    summary: "A person's picture, or their initials when there isn't one.",
    aliases: ["profile picture", "user image", "initials"],
    jobs: ["show who someone is beside their name"],
    until: "the person's name in text",
  },
  {
    name: "Badge",
    summary: "A short label on something: a status, a count, a tag.",
    aliases: ["tag", "chip", "pill", "status label", "count"],
    jobs: ["show an item's status", "show how many there are"],
    until: "the word in text-label-sm secondary text beside it",
  },
  {
    name: "Bottom tab bar",
    summary: "A phone app's main places, in a bar along the bottom of the screen.",
    aliases: ["bottom navigation", "mobile tab bar", "mobile nav"],
    jobs: ["move between up to five places on a phone"],
    until: "the Sidebar, which becomes a bottom sheet on phones",
  },
  {
    name: "Bubble",
    summary: "A chat message drawn as a bubble, with its reactions.",
    aliases: ["chat bubble", "speech bubble", "reactions"],
    jobs: ["show a chat between people, each side's messages apart"],
    until: "the message as text, as the Message stand-in shows; no bubble",
  },
  {
    name: "Calendar",
    summary: "A month grid to choose a date, or a range of dates, from.",
    aliases: ["month view", "date grid"],
    jobs: ["choose a date from a month"],
    until: 'the Input with type="date", inside a Field',
  },
  {
    name: "Carousel",
    summary: "A row of slides moved through one at a time.",
    aliases: ["slideshow", "image gallery", "swiper"],
    jobs: ["show a few images or cards one at a time"],
    until: "the slides in a row that scrolls sideways (overflow-x-auto with snap points), each a Card",
  },
  {
    name: "Chart",
    summary: "Numbers drawn as bars, lines or areas, in the system's colours.",
    aliases: ["graph", "bar chart", "line chart", "data visualisation"],
    jobs: ["show a trend over time", "compare amounts"],
    until: "the numbers in a Table",
  },
  {
    name: "Checkbox",
    summary: "A box ticked to agree to something or to pick several options.",
    aliases: ["check box", "tick box", "checkbox group"],
    jobs: ["agree to terms", "pick several options from a list"],
    until: 'a native <input type="checkbox"> inside its <label>, in text-body-md; the rule check allows it',
  },
  {
    name: "Choice card",
    summary: "One option out of several, each a card with room to explain it.",
    aliases: ["option card", "radio card", "selectable card", "plan picker"],
    jobs: ["choose a plan or an option that needs explaining"],
    until: "a SegmentedControl for two to five short options, or a Menu of radio items for more",
  },
  {
    name: "Collapsible",
    summary: "One section that opens and closes in place.",
    aliases: ["disclosure", "expandable", "show more"],
    jobs: ["hide details until someone asks for them"],
    until: "a ghost Button with aria-expanded that shows and hides the section",
  },
  {
    name: "Combobox",
    summary: "One value chosen from a long list by typing to narrow it.",
    aliases: ["autocomplete", "typeahead", "searchable select", "autosuggest"],
    jobs: ["pick one of many options by typing part of it"],
    until: "a Menu of radio items for a short list; for a long one, an Input that filters a list on the page",
  },
  {
    name: "Command",
    summary: "A search box over every command and place, often opened with a shortcut.",
    aliases: ["command palette", "command menu", "cmd+k", "quick search", "spotlight"],
    jobs: ["jump to any page or action by typing"],
    until: "a Menu for a few actions; for more, an Input that filters a list on the page",
  },
  {
    name: "Context menu",
    summary: "Actions for the thing under the pointer, opened with a right-click or a long press.",
    aliases: ["right-click menu", "long-press menu"],
    jobs: ["offer an item's actions on right-click"],
    until: "a Menu from a ghost icon Button on the item: a right-click alone hides the actions from many people",
  },
  {
    name: "Data table",
    summary: "Rows people click, select, sort, filter or page through.",
    aliases: ["data grid", "datagrid", "sortable table", "list view"],
    jobs: ["sort, filter and select rows", "act on rows in bulk"],
    until: "a Table with its controls (a SegmentedControl or a Menu to sort and filter) above it and a row's actions in its last cell",
  },
  {
    name: "Date picker",
    summary: "A date, or a range of dates, chosen from a calendar or typed.",
    aliases: ["datepicker", "date input", "date range picker"],
    jobs: ["choose a date in a form", "choose a range of dates"],
    until: 'the Input with type="date", inside a Field',
  },
  {
    name: "Dialog",
    summary: "A window over the page for a short task, with the page blocked behind it.",
    aliases: ["modal", "popup window", "lightbox"],
    jobs: ["a short task that blocks the page until it's done or dismissed"],
    until: "for a decision, ask in place where the action is (the Button guide shows how); for a task that needs room, a Sheet",
  },
  {
    name: "Docked panel",
    summary: "A panel kept beside the work in the app shell: details, properties, comments.",
    aliases: ["inspector", "details pane", "split view", "properties panel"],
    jobs: ["keep an item's details beside the list it belongs to"],
    until: "a Sheet",
  },
  {
    name: "Empty",
    summary: "What a list, table or page shows when there's nothing in it yet, and how to fill it.",
    aliases: ["empty state", "zero state", "blank slate", "no results"],
    jobs: ["explain an empty list and how to add the first item", "say a search found nothing"],
    until: "a heading in text-heading-sm and a line of secondary text, with the Button that fills it, centred in the space",
  },
  {
    name: "Hover card",
    summary: "A preview of a person, link or item that shows on hover.",
    aliases: ["preview card", "profile preview", "link preview"],
    jobs: ["preview a linked item without leaving the page"],
    until: "a Tooltip for a short label; otherwise, the link itself",
  },
  {
    name: "Input group",
    summary: "An Input with things joined to its edge: an icon, a unit, a button.",
    aliases: ["input addon", "input with button", "prefix", "suffix", "search field with icon"],
    jobs: ["show a unit or an icon in a field", "join a button to a field"],
    until: "the Input with a Button beside it, in a row with gap-related; a unit goes in the FieldLabel",
  },
  {
    name: "Input OTP",
    summary: "A one-time code entered into separate boxes.",
    aliases: ["one-time code", "verification code", "PIN input", "2FA code"],
    jobs: ["enter a verification code"],
    until: 'the Input with inputMode="numeric" and autoComplete="one-time-code", inside a Field',
  },
  {
    name: "Item",
    summary: "A row for one thing in a list: its picture, name, details and actions.",
    aliases: ["list item", "list row", "media object"],
    jobs: ["show one thing in a list with its actions"],
    until: "a row with the item's text on the left and its actions in a Menu on the right",
  },
  {
    name: "Marker",
    summary: "A small line in a conversation that marks something: a date, a step, the assistant at work.",
    aliases: ["status line", "divider label", "date separator"],
    jobs: ["mark a day or a step in a conversation"],
    until: "a line of text-caption secondary text, centred",
  },
  {
    name: "Menubar",
    summary: "A row of menus along the top of an app: File, Edit, View.",
    aliases: ["menu bar", "application menu"],
    jobs: ["give a desktop-style app its menus"],
    until: "a Button group of Menus",
  },
  {
    name: "Message",
    summary: "One message in a conversation: who sent it, when, and what it says.",
    aliases: ["chat message", "chat", "conversation"],
    jobs: ["show a conversation with a person or an assistant"],
    until: "each message as its sender's name in text-label-md and its time in text-caption above its text, in a column with gap-group",
  },
  {
    name: "Message scroller",
    summary: "A conversation's scrolling area: it keeps to the newest message and offers a way back to it.",
    aliases: ["chat scroll", "stick to bottom", "conversation view"],
    jobs: ["keep a conversation scrolled to its newest message"],
    until: "overflow-y-auto on the conversation, scrolled to its end as messages arrive",
  },
  {
    name: "Navigation menu",
    summary: "A site's top navigation, with menus of links that open from it.",
    aliases: ["nav bar", "top navigation", "header navigation", "mega menu"],
    jobs: ["navigate a website from its header"],
    until: "links in the header, in text; the Sidebar for an app's places",
  },
  {
    name: "Pagination",
    summary: "Moving between the pages of a long list.",
    aliases: ["pager", "page numbers", "next and previous"],
    jobs: ["move through pages of results"],
    until: 'Previous and Next Buttons with "Page 2 of 9" in text between them',
  },
  {
    name: "Popover",
    summary: "Content or controls that open next to the thing that opened them.",
    aliases: ["popup", "flyout", "callout bubble"],
    jobs: ["show controls or details next to a button without leaving the page"],
    until: "a Menu for actions, or a Sheet for a form",
  },
  {
    name: "Progress",
    summary: "How far a task has got, as a bar.",
    aliases: ["progress bar", "loading bar", "meter"],
    jobs: ["show how far an upload has got"],
    until: 'the progress in text, such as "3 of 10 uploaded"',
  },
  {
    name: "Radio group",
    summary: "One option out of a few, each with room for a description.",
    aliases: ["radio buttons", "radio", "option group"],
    jobs: ["choose one of a few options in a form"],
    until: "a SegmentedControl for two to five short options, or a Menu of radio items for more",
  },
  {
    name: "Resizable",
    summary: "Panels people resize by dragging the edge between them.",
    aliases: ["split pane", "resizable panels", "splitter"],
    jobs: ["let people resize panels side by side"],
    until: "panels at fixed widths (w-inspector, w-form)",
  },
  {
    name: "Scroll area",
    summary: "A region that scrolls, with scrollbars styled to match.",
    aliases: ["scroll container", "custom scrollbar"],
    jobs: ["scroll a region inside the page"],
    until: "overflow-auto on the region, with the browser's own scrollbars",
  },
  {
    name: "Select",
    summary: "One value chosen from a list, in a form.",
    aliases: ["native select", "dropdown", "select box", "picker", "listbox"],
    jobs: ["choose one value in a form from a list"],
    until: "a Menu of radio items whose trigger shows the current choice",
  },
  {
    name: "Separator",
    summary: "A line between groups of content.",
    aliases: ["divider", "hr", "rule"],
    jobs: ["separate groups in a list or a page"],
    until: "a hairline on the group (border-t border-line-subtle), or space (gap-section)",
  },
  {
    name: "Skeleton",
    summary: "Placeholder shapes where content will appear while it loads.",
    aliases: ["placeholder", "loading placeholder", "shimmer"],
    jobs: ["hold a page's shape while its content loads"],
    until: "a line of secondary text saying what's loading",
  },
  {
    name: "Slider",
    summary: "A value chosen by dragging along a track.",
    aliases: ["range", "range slider"],
    jobs: ["choose a value in a range, such as a volume"],
    until: 'the Input with type="number" and its min, max and step, inside a Field',
  },
  {
    name: "Spinner",
    summary: "A small turning mark that says something's loading.",
    aliases: ["loader", "loading indicator", "activity indicator"],
    jobs: ["show that something's loading"],
    until: "the Button's loading prop for an action; a line of secondary text for content",
  },
  {
    name: "Stepper",
    summary: "The steps of a process, with where you are in it.",
    // Not "steps": that's numbered instructions, the Steps component, as docs tools use the word.
    aliases: ["wizard", "progress steps", "step indicator", "multi-step form", "form in stages", "onboarding checklist", "setup checklist"],
    jobs: ["show progress through a process of several steps", "split a long form into stages with Back and Next", "show which setup tasks are done"],
    until: 'a line such as "Step 2 of 4" in text-body-sm secondary text above the title',
  },
  {
    name: "Switch",
    summary: "A setting turned on or off, taking effect at once.",
    aliases: ["toggle switch", "on/off switch"],
    jobs: ["turn a setting on or off"],
    until: "a ghost toggle Button named for the setting",
  },
  {
    name: "Tabs",
    summary: "Views of the same thing, one shown at a time, switched from a row of labels.",
    aliases: ["tab bar", "tab strip", "tabbed panel"],
    jobs: ["switch between views of the same thing"],
    until: "a SegmentedControl above the views, for two to five of them",
  },
  {
    name: "Textarea",
    summary: "Several lines of text: a message, a description, a comment.",
    aliases: ["text area", "multi-line input", "comment box", "message field"],
    jobs: ["take several lines of text"],
    until: "a plain <textarea> in a Field, styled like the Input",
  },
];

/*
 * Every component in shadcn/ui's registry (its `registry:ui` items, read with `npx shadcn search
 * @shadcn` on 2026-11-06), plus the two its docs build from others (Date picker, Data table). The
 * guides build fails unless each finds something in the catalogue, by name or by another name, or
 * is in `notComponents` with the reason: an agent asking for any of shadcn's components learns
 * what this system has or plans for it. When shadcn adds one, add it here and the build says what
 * to decide.
 */
export const shadcnComponents = [
  "accordion", "alert", "alert-dialog", "aspect-ratio", "attachment", "avatar", "badge", "breadcrumb", "bubble", "button", "button-group",
  "calendar", "card", "carousel", "chart", "checkbox", "collapsible", "combobox", "command", "context-menu", "data-table", "date-picker",
  "dialog", "direction", "drawer", "dropdown-menu", "empty", "field", "form", "hover-card", "input", "input-group", "input-otp", "item",
  "kbd", "label", "marker", "menubar", "message", "message-scroller", "native-select", "navigation-menu", "pagination", "popover",
  "progress", "radio-group", "resizable", "scroll-area", "select", "separator", "sheet", "sidebar", "skeleton", "slider", "sonner",
  "spinner", "switch", "table", "tabs", "textarea", "toggle", "toggle-group", "tooltip",
];

/** shadcn items that aren't components here, and why. */
export const notComponents: Record<string, string> = {
  direction: "a provider for right-to-left text; right-to-left support is a decision for the whole system, not yet made",
};
