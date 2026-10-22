### Menu

[dropdown-menu](/r/dropdown-menu.json): `components/ui/dropdown-menu.tsx`. `import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuLabel, DropdownMenuGroup, DropdownMenuCheckboxItem, DropdownMenuRadioGroup, DropdownMenuRadioItem, DropdownMenuSub, DropdownMenuSubTrigger, DropdownMenuSubContent } from "@/components/ui/dropdown-menu"`.

```tsx
<DropdownMenu>
  <DropdownMenuTrigger>
    <Button iconEnd={ChevronDown}>Actions</Button>   // wraps one Button, like Tooltip
  </DropdownMenuTrigger>
  <DropdownMenuContent>
    <DropdownMenuItem icon={Pencil} shortcut={["mod", "E"]} onSelect={edit}>Edit</DropdownMenuItem>
    <DropdownMenuSub>
      <DropdownMenuSubTrigger icon={Share}>Share</DropdownMenuSubTrigger>
      <DropdownMenuSubContent>
        <DropdownMenuItem onSelect={copyLink}>Copy link</DropdownMenuItem>
      </DropdownMenuSubContent>
    </DropdownMenuSub>
    <DropdownMenuSeparator />
    <DropdownMenuGroup>
      <DropdownMenuLabel>View</DropdownMenuLabel>
      <DropdownMenuCheckboxItem checked={grid} onCheckedChange={setGrid}>Show grid</DropdownMenuCheckboxItem>
    </DropdownMenuGroup>
    <DropdownMenuRadioGroup value={sort} onValueChange={setSort}>
      <DropdownMenuLabel>Sort by</DropdownMenuLabel>
      <DropdownMenuRadioItem value="name">Name</DropdownMenuRadioItem>
      <DropdownMenuRadioItem value="date">Date</DropdownMenuRadioItem>
    </DropdownMenuRadioGroup>
    <DropdownMenuSeparator />
    <DropdownMenuItem disabled>Archive</DropdownMenuItem>
    <DropdownMenuItem variant="danger" icon={Trash2} onSelect={remove}>Delete</DropdownMenuItem>
  </DropdownMenuContent>
</DropdownMenu>
```

- A list of actions or choices opened from one Button. For going to pages use links; for a value in a form, a select.
- Items: `icon` (a Lucide icon), `shortcut` (keys as for Kbd: `["mod", "E"]`), `variant` (`"default"` or `"danger"`), `disabled`, `onSelect`.
- `DropdownMenuCheckboxItem` (`checked`, `onCheckedChange`) and `DropdownMenuRadioGroup` (`value`, `onValueChange`) with `DropdownMenuRadioItem` (`value`) stay open when changed; anything else closes the menu.
- `DropdownMenuLabel` names a group; `DropdownMenuSeparator` divides groups.
- Submenus: `DropdownMenuSub` holding a `DropdownMenuSubTrigger` and a `DropdownMenuSubContent`.
- Opens below its trigger, lined up with its start edge, and flips when there's no room. Keyboard: Enter, Space or ↓ opens; arrows move; → and ← open and close a submenu; letters jump; Esc closes.
