// Generated from components/ui/command-line.docs.ts by npm run guides:build: example 2, "An install line in a page header, following the reader's package manager". Don't edit.
import { CommandLine } from "@/components/ui/command-line";

export function PackageHeader() {
  return (
    <header className="flex flex-wrap items-center justify-between gap-related">
      <h1 className="text-title-md text-fg-default">@acme/storage</h1>
      <CommandLine
        label="Install"
        commands={{ pnpm: "pnpm add @acme/storage", npm: "npm install @acme/storage", yarn: "yarn add @acme/storage", bun: "bun add @acme/storage" }}
        copiedNote="Paste it into your project's terminal."
      />
    </header>
  );
}
