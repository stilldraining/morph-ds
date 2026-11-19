import { InstallCommand } from "@/components/ui/install-command";

/**
 * How to install @acme/storage: one command per package manager. The reader's choice is shared
 * with every other install command on the page.
 */
export function InstallStorage() {
  return (
    <section className="flex flex-col gap-3">
      <p className="text-fg-secondary">Add @acme/storage to your project:</p>
      <InstallCommand
        commands={{
          pnpm: "pnpm add @acme/storage",
          npm: "npm install @acme/storage",
          yarn: "yarn add @acme/storage",
          bun: "bun add @acme/storage",
        }}
        copiedNote="Paste it into your project's terminal."
      />
    </section>
  );
}
