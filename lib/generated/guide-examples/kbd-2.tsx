// Generated from components/ui/kbd.docs.ts by npm run guides:build: example 2, "A list of shortcuts". Don't edit.
import { Kbd } from "@/components/ui/kbd";

const shortcuts = [
  { does: "New note", keys: ["mod", "N"] },
  { does: "Find in note", keys: ["mod", "F"] },
  { does: "Next note", keys: ["alt", "down"] },
];

export function ShortcutList() {
  return (
    <dl className="flex max-w-form flex-col gap-related">
      {shortcuts.map((s) => (
        <div key={s.does} className="flex items-center justify-between text-body-sm text-fg-secondary">
          <dt>{s.does}</dt>
          <dd>
            <Kbd keys={s.keys} />
          </dd>
        </div>
      ))}
    </dl>
  );
}
