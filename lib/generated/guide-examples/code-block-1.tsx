// Generated from components/ui/code-block.docs.ts by npm run guides:build: example 1, "A file with the changed lines marked". Don't edit.
import { CodeBlock } from "@/components/ui/code-block";

const source = `export function total(items: { price: number; qty: number }[]) {
  return items.reduce((sum, i) => sum + i.price * i.qty, 0); // [!code --]
  return items.reduce((sum, i) => sum + Math.round(i.price * 100) * i.qty, 0) / 100; // [!code ++]
}`;

export async function RoundingFix() {
  return <CodeBlock code={source} lang="ts" title="lib/cart.ts" />;
}
