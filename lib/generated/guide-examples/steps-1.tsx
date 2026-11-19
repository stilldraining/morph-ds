// Generated from components/ui/steps.docs.ts by npm run guides:build: example 1, "Connecting a service: a command, then a key". Don't edit.
import { CodeBlock } from "@/components/ui/code-block";
import { InstallCommand } from "@/components/ui/install-command";
import { Step, Steps } from "@/components/ui/steps";

export async function ConnectStorage() {
  return (
    <Steps>
      <Step title="Install the client" description="It talks to the bucket for you.">
        <InstallCommand commands={{ pnpm: "pnpm add @acme/storage", npm: "npm install @acme/storage", yarn: "yarn add @acme/storage", bun: "bun add @acme/storage" }} />
      </Step>
      <Step title="Add your key" description="Copy it from Settings, under Storage, into .env.local.">
        <CodeBlock code={"ACME_STORAGE_KEY=sk_live_..."} lang="bash" title=".env.local" />
      </Step>
      <Step title="Restart the server" description="It reads the key when it starts." />
    </Steps>
  );
}
