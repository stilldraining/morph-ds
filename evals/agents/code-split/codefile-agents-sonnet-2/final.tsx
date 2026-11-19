import { CodeBlock } from "@/components/ui/code-block";

const config = `import { defineConfig } from "@acme/storage";

export default defineConfig({ bucket: process.env.ACME_BUCKET });`;

export async function ConfigExample() {
  return (
    <div className="max-w-reading">
      <CodeBlock
        code={config}
        lang="ts"
        title="storage.config.ts"
        highlight={[3]}
        copiedNote="Paste it into a new file at your project's root."
      />
    </div>
  );
}
