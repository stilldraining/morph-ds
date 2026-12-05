import type { ComponentDocs } from "@/lib/docs";

export const dropdownMenuDocs: ComponentDocs = {
  name: "Menu",
  summary: "A list of actions or choices that opens from one Button.",
  aliases: ["dropdown menu", "dropdown", "action menu", "overflow menu", "more menu", "kebab menu"],
  jobs: ["offer more actions from one button", "choose one of several options from a button", "hold a row's actions in a list or table"],
  changes: [
    {
      version: "0.2.0",
      date: "2026-12-05",
      note: "Moves on the reveal role in CSS, which Base UI's own marks switch, instead of code of its own. It fades out whatever closes it, Esc and a click outside included.",
    },
    {
      version: "0.1.1",
      date: "2026-12-04",
      note: "Items stay 32px on touch screens instead of growing to 44px, as shadcn's do; the whole row is the tap area.",
    },
    { version: "0.1.0", date: "2026-11-06", note: "First version, before the first release." },
  ],
  use: [
    "Actions on one thing (Edit, Share, Delete), or a few settings for a view (ticks, a sort order).",
    "Parts follow shadcn's names: DropdownMenu, DropdownMenuTrigger around one Button, DropdownMenuContent, then items, labels, separators, ticks, radios and submenus.",
    'Item details use the system\'s words: icon, shortcut (keys as for Kbd: ["mod", "E"]) and variant="danger".',
    'An item that goes somewhere takes href (and target="_blank" for a new tab): it\'s a real link, and closes the menu like any item.',
  ],
  instead: [
    { when: "Navigation the page shows all the time", use: "links" },
    { when: "Choosing a value in a form", use: "Select" },
    { when: "One or two actions", use: "Buttons, shown directly" },
    { when: "Two to five view options seen at once", use: "Segmented control" },
  ],
  motion: {
    feeling: "Quick to open, quick to read, out of the way the moment you choose.",
    moves: [
      {
        part: "menu",
        trigger: "opening",
        change: "grows out of its trigger: fades in from 96% and 4px toward the trigger, from the side it lands on",
        role: "reveal",
        audit: "open the menu",
      },
      {
        part: "submenu",
        trigger: "100ms of pointing, a click, or →",
        change: "the same, from the side it opens on",
        role: "reveal",
        audit: "compose-submenu / open the submenu by pointing",
      },
      {
        part: "highlight",
        trigger: "pointer or arrow keys",
        change: "on at once, with no fade, so it keeps up with a fast hand",
        role: "none",
        audit: "move down its items",
      },
      {
        part: "item",
        trigger: "pressing it",
        change: "takes the pressed colour at once while held; on release the menu closes at once",
        role: "none",
        audit: "choose an item",
      },
      {
        part: "menu",
        trigger: "choosing, Esc, Tab or a click outside",
        change: "fades out; an open submenu goes with it",
        role: "reveal",
        audit: "close it with Esc",
      },
    ],
    reduced: "Menus fade in and out where they rest; nothing grows or moves.",
    donts: [
      "Don't fade the highlight: a trail of half-lit items lags behind a fast hand.",
      "Don't hold the menu open after choosing (a blink, a dim): morph may offer one as a personality.",
    ],
  },
  keyboard: [
    {
      keys: ["Enter"],
      does: "On the trigger, opens the menu on its first item (Space and ↓ too; ↑ opens on the last one that can be chosen). On an item, chooses it.",
    },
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
    "Items are 32px on every screen, the whole row tappable; a tap opens a submenu.",
  ],
  rules: [
    { rule: "One Button inside DropdownMenuTrigger." },
    { rule: "At least three items; one or two actions are better shown as Buttons." },
    { rule: 'Use variant="danger" for destructive items, with a confirmation elsewhere when it can\'t be undone.' },
    { rule: "A shortcut shown in a menu must also work outside it; the menu only shows it." },
    { rule: "className is for placement only (margin, and flex or grid placement); never colour, edges, corners, padding, height or type.", checkedBy: 22 },
  ],
  related: [
    { name: "Button", when: "The trigger, and actions that don't need a menu" },
    { name: "Kbd", when: "The shortcuts beside items" },
    { name: "Breadcrumb", when: "Will fold long trails into a Menu" },
  ],
  morph: ["Highlight at once, fading or sliding", "Blink or dim on choosing", "Inset and item height", "Bounce on opening"],
  preview: {
    controls: [
      {
        key: "side",
        name: "Side",
        options: [
          { value: "bottom", label: "Bottom", explain: "Opens below its button, the usual place. If there's no room, it opens above." },
          { value: "top", label: "Top", explain: "Opens above its button, for a button near the bottom of the screen." },
        ],
      },
      {
        key: "align",
        name: "Align",
        options: [
          { value: "start", label: "Start", explain: "Lines up with the button's left edge, the usual way." },
          { value: "end", label: "End", explain: "Lines up with the button's right edge, for a button at the end of a row." },
        ],
      },
      {
        key: "state",
        name: "State",
        options: [
          {
            value: "rest",
            label: "Rest",
            explain: "Point at an item to highlight it. Press the button above for the real menu, which also works with the keyboard.",
          },
          {
            value: "highlight",
            label: "Highlight",
            explain: "The item under the pointer, or chosen with the arrow keys, lights up at once to keep up with you.",
          },
          { value: "pressed", label: "Pressed", explain: "Holding an item down darkens it. Letting go chooses it and closes the menu." },
        ],
      },
    ],
    start: { side: "bottom", align: "start", state: "rest" },
    tools: {
      slow: "Motion at quarter speed. Press the button to watch the menu grow out of it.",
      reduced: "For people who ask for less movement: the menu fades in and out without growing or moving.",
      taps: "Each item's whole row is its tap area, 32px tall on every screen. The button's tap area is at least 44px.",
    },
  },
  usage:
    'import { Ellipsis } from "lucide-react"\nimport { Button } from "@/components/ui/button"\nimport { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"\n\n<DropdownMenu>\n  <DropdownMenuTrigger>\n    <Button variant="ghost" icon={<Ellipsis />} label="Comment actions" />\n  </DropdownMenuTrigger>\n  <DropdownMenuContent align="end">\n    <DropdownMenuItem onSelect={reply}>Reply</DropdownMenuItem>\n  </DropdownMenuContent>\n</DropdownMenu>',
  notLike: [
    "DropdownMenuTrigger wraps one of the system's Buttons, like Tooltip: <DropdownMenuTrigger><Button …/></DropdownMenuTrigger>. There's no asChild, and the trigger isn't a button itself.",
    "Items run their action through onSelect, not onClick, and the menu closes after. An icon is the icon prop, an element (icon={<Pencil />}), not a child.",
    'A destructive item is variant="danger", not "destructive". A shortcut is the shortcut prop, keys as for Kbd (shortcut={["mod", "E"]}); there\'s no DropdownMenuShortcut, and it\'s only shown: make the keys work yourself.',
    "There's no inset prop and no DropdownMenuPortal: every label starts at the same edge, and a tick or radio shows at the row's end.",
    "Ticks and radios are controlled: DropdownMenuCheckboxItem takes checked and onCheckedChange; DropdownMenuRadioGroup takes value and onValueChange, and each DropdownMenuRadioItem a value. They leave the menu open.",
    'A disabled item says why in its description: <DropdownMenuItem disabled description="Only owners can archive">.',
    "For going to a page, an item takes href; for a value in a form, a select (planned).",
  ],
  examples: [
    {
      title: "A row's actions: icons, a shortcut, a submenu and a danger item",
      code: `"use client";

import { Copy, Ellipsis, FolderInput, Pencil, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

type Folder = { id: string; name: string };

export function NoteActions(props: { folders: Folder[]; canDelete: boolean; onRename: () => void; onCopy: () => void; onMove: (folder: string) => void; onDelete: () => void }) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger>
        <Button variant="ghost" size="sm" icon={<Ellipsis />} label="Note actions" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem icon={<Pencil />} shortcut={["F2"]} onSelect={props.onRename}>
          Rename
        </DropdownMenuItem>
        <DropdownMenuItem icon={<Copy />} onSelect={props.onCopy}>
          Make a copy
        </DropdownMenuItem>
        <DropdownMenuSub>
          <DropdownMenuSubTrigger icon={<FolderInput />}>Move to</DropdownMenuSubTrigger>
          <DropdownMenuSubContent>
            {props.folders.map((f) => (
              <DropdownMenuItem key={f.id} onSelect={() => props.onMove(f.id)}>
                {f.name}
              </DropdownMenuItem>
            ))}
          </DropdownMenuSubContent>
        </DropdownMenuSub>
        <DropdownMenuSeparator />
        <DropdownMenuItem variant="danger" icon={<Trash2 />} disabled={!props.canDelete} description={props.canDelete ? undefined : "Only the note's owner can delete it"} onSelect={props.onDelete}>
          Delete
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}`,
    },
    {
      title: "Choices kept in state: ticks and one of a few",
      code: `"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const densities = { comfortable: "Comfortable", compact: "Compact" } as const;
type Density = keyof typeof densities;

export function ListDisplay() {
  const [density, setDensity] = useState<Density>("comfortable");
  const [previews, setPreviews] = useState(true);
  const [unreadFirst, setUnreadFirst] = useState(false);
  return (
    <DropdownMenu>
      <DropdownMenuTrigger>
        <Button size="sm" iconEnd={<ChevronDown />}>
          {densities[density]}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuRadioGroup value={density} onValueChange={setDensity}>
          <DropdownMenuLabel>Density</DropdownMenuLabel>
          {(Object.keys(densities) as Density[]).map((d) => (
            <DropdownMenuRadioItem key={d} value={d}>
              {densities[d]}
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuLabel>Show</DropdownMenuLabel>
          <DropdownMenuCheckboxItem checked={previews} onCheckedChange={setPreviews}>
            Message previews
          </DropdownMenuCheckboxItem>
          <DropdownMenuCheckboxItem checked={unreadFirst} onCheckedChange={setUnreadFirst}>
            Unread first
          </DropdownMenuCheckboxItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}`,
    },
  ],
};
