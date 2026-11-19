import { InstallCommand } from "@/components/ui/install-command";

export async function InstallStorage() {
  return (
    <div className="flex max-w-reading flex-col gap-related">
      <InstallCommand
        commands={{
          pnpm: "pnpm add @acme/storage",
          npm: "npm install @acme/storage",
          yarn: "yarn add @acme/storage",
          bun: "bun add @acme/storage",
        }}
        copiedNote="Paste it into your project's terminal."
      />
    </div>
  );
}
