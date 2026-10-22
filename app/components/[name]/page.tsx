import { Download } from "lucide-react";

import { Button } from "@/components/ui/button";
import { CodeBlock } from "@/components/ui/code-block";
import { Tooltip } from "@/components/ui/tooltip";

// Phase 1 of the component page: proving the address, the static export and caching.
// Every component gets a page; the list is fixed at build time, as a static export needs.
const components = ["button"];

export function generateStaticParams() {
  return components.map((name) => ({ name }));
}

export default async function ComponentPage({ params }: PageProps<"/components/[name]">) {
  "use cache";
  const { name } = await params;
  return (
    <main className="mx-auto flex max-w-reading flex-col gap-section px-gutter py-section">
      <h1 className="text-title-md text-fg-default">{name}</h1>
      <Tooltip content="Downloads the file">
        <Button icon={<Download />}>Download</Button>
      </Tooltip>
      <CodeBlock code={`<Button icon={<Download />}>Download</Button>`} />
    </main>
  );
}
