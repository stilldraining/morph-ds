### Menu

[menu](/r/menu.json): `components/ui/menu.tsx`. `import { Menu } from "@/components/ui/menu"`.

```tsx
<Menu
  trigger={<Button iconEnd={ChevronDown}>Actions</Button>}
  items={[
    { label: "Edit", icon: Pencil, shortcut: ["mod", "E"], onSelect: edit },
    { type: "submenu", label: "Share", icon: Share, items: [{ label: "Copy link", onSelect: copyLink }] },
    { type: "separator" },
    { type: "label", label: "View" },
    { type: "checkbox", label: "Show grid", checked: grid, onCheckedChange: setGrid },
    { type: "label", label: "Sort by" },
    { type: "radio", value: sort, onValueChange: setSort, options: [{ value: "name", label: "Name" }, { value: "date", label: "Date" }] },
    { type: "separator" },
    { label: "Archive", disabled: true },
    { label: "Delete", icon: Trash2, variant: "danger", onSelect: remove },
  ]}
/>
```

- A list of actions or choices opened from one Button. For going to pages use links; for a value in a form, a select.
- `trigger` is one Button. `items` is the menu, top to bottom.
- An action (no `type`, or `type: "item"`): `label`, `icon` (a Lucide icon), `shortcut` (keys as for Kbd: `["mod", "E"]`), `variant` (`"default"` or `"danger"`), `disabled`, `onSelect`.
- `{ type: "checkbox", label, checked, onCheckedChange }` and `{ type: "radio", value, onValueChange, options }` stay open when changed; anything else closes the menu.
- `{ type: "label", label }` names the items after it; `{ type: "separator" }` divides groups.
- Submenus: `{ type: "submenu", label, icon, items }`.
- Opens below its trigger, lined up with its start edge, and flips when there's no room. Keyboard: Enter, Space or ↓ opens; arrows move; → and ← open and close a submenu; letters jump; Esc closes.
