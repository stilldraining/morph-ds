// Generated from components/ui/install-command.docs.ts by npm run guides:build: example 1, "Install a package, then use it". Don't edit.
import { Code } from "@/components/ui/code";
import { InstallCommand } from "@/components/ui/install-command";

export async function InstallZod() {
  return (
    <div className="flex max-w-reading flex-col gap-related">
      <InstallCommand
        commands={{ pnpm: "pnpm add zod", npm: "npm install zod", yarn: "yarn add zod", bun: "bun add zod" }}
        copiedNote="Paste it into your project's terminal."
      />
      <p className="text-body-md text-fg-secondary">
        Then import <Code>z</Code> where you check input.
      </p>
    </div>
  );
}
