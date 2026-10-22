### Menu

[menu](/r/menu.json): `components/ui/menu.tsx`. `import { Menu, MenuTrigger, MenuContent, MenuItem, MenuSeparator, MenuLabel, MenuGroup, MenuCheckboxItem, MenuRadioGroup, MenuRadioItem, MenuSub, MenuSubTrigger, MenuSubContent } from "@/components/ui/menu"`.

```tsx
<Menu>
  <MenuTrigger>
    <Button iconEnd={ChevronDown}>Actions</Button>   // wraps one Button, like Tooltip
  </MenuTrigger>
  <MenuContent>
    <MenuItem icon={Pencil} shortcut={["mod", "E"]} onSelect={edit}>Edit</MenuItem>
    <MenuSub>
      <MenuSubTrigger icon={Share}>Share</MenuSubTrigger>
      <MenuSubContent>
        <MenuItem onSelect={copyLink}>Copy link</MenuItem>
      </MenuSubContent>
    </MenuSub>
    <MenuSeparator />
    <MenuGroup>
      <MenuLabel>View</MenuLabel>
      <MenuCheckboxItem checked={grid} onCheckedChange={setGrid}>Show grid</MenuCheckboxItem>
    </MenuGroup>
    <MenuRadioGroup value={sort} onValueChange={setSort}>
      <MenuLabel>Sort by</MenuLabel>
      <MenuRadioItem value="name">Name</MenuRadioItem>
      <MenuRadioItem value="date">Date</MenuRadioItem>
    </MenuRadioGroup>
    <MenuSeparator />
    <MenuItem disabled>Archive</MenuItem>
    <MenuItem variant="danger" icon={Trash2} onSelect={remove}>Delete</MenuItem>
  </MenuContent>
</Menu>
```

- A list of actions or choices opened from one Button. For going to pages use links; for a value in a form, a select.
- Items: `icon` (a Lucide icon), `shortcut` (keys as for Kbd: `["mod", "E"]`), `variant` (`"default"` or `"danger"`), `disabled`, `onSelect`.
- `MenuCheckboxItem` (`checked`, `onCheckedChange`) and `MenuRadioGroup` (`value`, `onValueChange`) with `MenuRadioItem` (`value`) stay open when changed; anything else closes the menu.
- `MenuLabel` names a group; `MenuSeparator` divides groups.
- Submenus: `MenuSub` holding a `MenuSubTrigger` and a `MenuSubContent`.
- Opens below its trigger, lined up with its start edge, and flips when there's no room. Keyboard: Enter, Space or ↓ opens; arrows move; → and ← open and close a submenu; letters jump; Esc closes.
