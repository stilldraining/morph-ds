// Generated from components/ui/code-block.docs.ts by npm run guides:build: example 2, "Install steps: the command for every package manager, then code in a sentence". Don't edit.
import { Code, CodeBlock } from "@/components/ui/code-block";

export async function InstallSteps() {
  return (
    <div className="flex max-w-reading flex-col gap-related">
      <CodeBlock commands={{ pnpm: "pnpm add zod", npm: "npm install zod", yarn: "yarn add zod", bun: "bun add zod" }} />
      <p className="text-body-md text-fg-secondary">
        Then import <Code>z</Code> from <Code>zod</Code> where you check input.
      </p>
    </div>
  );
}
