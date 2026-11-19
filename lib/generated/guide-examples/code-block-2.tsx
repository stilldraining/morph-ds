// Generated from components/ui/code-block.docs.ts by npm run guides:build: example 2, "Setup steps: install, then the file to add". Don't edit.
import { CodeBlock } from "@/components/ui/code-block";
import { InstallCommand } from "@/components/ui/install-command";

const config = `import { defineConfig } from "@acme/storage";

export default defineConfig({ bucket: process.env.ACME_BUCKET });`;

export async function StorageSetup() {
  return (
    <div className="flex max-w-reading flex-col gap-related">
      <InstallCommand commands={{ pnpm: "pnpm add @acme/storage", npm: "npm install @acme/storage", yarn: "yarn add @acme/storage", bun: "bun add @acme/storage" }} />
      <CodeBlock code={config} lang="ts" title="storage.config.ts" highlight={[3]} copiedNote="Paste it into a new file at your project's root." />
    </div>
  );
}
