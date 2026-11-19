import { InstallCommand } from "@/components/ui/install-command";

export async function InstallStorage() {
  return (
    <section className="flex max-w-reading flex-col gap-related">
      <h2 className="text-heading-md text-fg-default">Install</h2>
      <p className="text-body-md text-fg-secondary">Add the package to your project with your package manager.</p>
      <InstallCommand
        commands={{
          pnpm: "pnpm add @acme/storage",
          npm: "npm install @acme/storage",
          yarn: "yarn add @acme/storage",
          bun: "bun add @acme/storage",
        }}
        copiedNote="Paste it into a terminal in your project's folder."
      />
    </section>
  );
}
