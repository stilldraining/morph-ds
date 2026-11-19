// Generated from components/ui/install-command.docs.ts by npm run guides:build: example 2, "A command to run with the package manager's runner". Don't edit.
import { InstallCommand } from "@/components/ui/install-command";

export async function CreateApp() {
  return (
    <InstallCommand
      commands={{ pnpm: "pnpm create acme-app", npm: "npm create acme-app", yarn: "yarn create acme-app", bun: "bun create acme-app" }}
    />
  );
}
