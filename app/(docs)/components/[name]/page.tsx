import { readFileSync } from "node:fs";
import { join } from "node:path";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import { Breadcrumb } from "@/components/ui/breadcrumb";
import { CommandLine } from "@/components/ui/command-line";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { installCommands } from "@/lib/install";

import { pages } from "../pages";
import { AiHandoff } from "../../ai-handoff";
import { Sections } from "./sections";
import { Stage } from "./stage";

// A static list, as the snapshot and prerendering need: every component with a page.
export function generateStaticParams() {
  return Object.keys(pages).map((name) => ({ name }));
}

// Reading the address waits on the request, so it sits inside a boundary, as Next asks for
// instant navigation. Every listed page is prerendered whole, so the fallback is never seen there.
export default function ComponentPage({ params }: PageProps<"/components/[name]">) {
  return (
    <Suspense fallback={<article className="mx-auto w-full max-w-page px-gutter pt-6 md:px-16" />}>
      <Page params={params} />
    </Suspense>
  );
}

async function Page({ params }: { params: PageProps<"/components/[name]">["params"] }) {
  "use cache";
  const { name } = await params;
  const docs = pages[name];
  // A name with no page (a typed address) is rendered on request, so it ends in the 404 page here.
  if (!docs) notFound();
  // The component's guide for AI tools, generated from its code by npm run guides:build.
  const guide = readFileSync(join(process.cwd(), "public/guides", `${name}.md`), "utf8");
  return (
    // From md the content's left edge moves in by a toggle's width, and the toggle hangs in
    // that margin: the breadcrumb, title and everything below share one left edge. Phones
    // have no margin to spare, so there it sits at the row's end, keeping that edge clear.
    // The right margin matches the left, so the page doesn't look pushed to one side.
    <article className="mx-auto flex w-full max-w-page flex-col px-gutter pt-6 pb-24 md:px-16">
      <div className="relative flex h-8 items-center gap-related">
        <span className="order-last ml-auto inline-flex md:absolute md:top-0 md:right-full md:order-none md:mr-2 md:ml-0">
          <SidebarTrigger />
        </span>
        {/* The breadcrumb answers to its container: the full trail where there's room. */}
        <div className="@container min-w-0 flex-1">
          <Breadcrumb items={[{ label: "Components" }, { label: docs.name }]} />
        </div>
      </div>
      <header className="mt-12 flex flex-col gap-related">
        <h1 className="text-title-md text-fg-default">{docs.name}</h1>
        <p className="max-w-reading text-body-md text-fg-secondary">{docs.summary}</p>
      </header>
      <div className="mt-section flex flex-wrap items-center justify-between gap-related">
        <CommandLine
          commands={installCommands(name)}
          label="Install"
          hint="Run this in your project's terminal. It adds the code to your project, ready to use."
          copiedNote="Paste it into your project's terminal."
        />
        <AiHandoff name={docs.name} slug={name} guide={guide} />
      </div>

      {docs.preview && <Stage slug={name} name={docs.name} docs={docs.preview} />}
      <Sections docs={docs} slug={name} />
    </article>
  );
}
