// Generated from components/ui/kbd.docs.ts by npm run guides:build: example 1, "A hint under a search box". Don't edit.
import { Kbd } from "@/components/ui/kbd";

export function SearchHint() {
  return (
    <p className="flex items-center gap-1.5 text-body-sm text-fg-secondary">
      Press <Kbd keys={["mod", "K"]} /> to search from anywhere, <Kbd>Esc</Kbd> to close.
    </p>
  );
}
