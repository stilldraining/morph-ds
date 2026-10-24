import { Suspense } from "react";

import { Breadcrumb } from "@/components/ui/breadcrumb";
import { SidebarTrigger } from "@/components/ui/sidebar";

import { pages, sections } from "../pages";
import { AiHandoff, InstallCommand } from "./page-actions";

// A static list, as the snapshot and prerendering need: every component with a page.
export function generateStaticParams() {
  return Object.keys(pages).map((name) => ({ name }));
}

// Reading the address waits on the request, so it sits inside a boundary, as Next asks for
// instant navigation. Every listed page is prerendered whole, so the fallback is never seen there.
export default function ComponentPage({ params }: PageProps<"/components/[name]">) {
  return (
    <Suspense fallback={<article className="mx-auto w-full max-w-page px-gutter pt-6" />}>
      <Page params={params} />
    </Suspense>
  );
}

async function Page({ params }: { params: PageProps<"/components/[name]">["params"] }) {
  "use cache";
  const { name } = await params;
  const docs = pages[name];
  return (
    // From md the content's left edge moves in by a toggle's width, and the toggle hangs in
    // that margin: the breadcrumb, title and everything below share one left edge. Phones
    // have no margin to spare, so there it sits at the row's end, keeping that edge clear.
    <article className="mx-auto flex w-full max-w-page flex-col px-gutter pt-6 pb-24 md:pl-16">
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
        <InstallCommand slug={name} />
        <AiHandoff name={docs.name} slug={name} />
      </div>

      {/* The stage and the sections are filled in phases 3 and 4. */}
      <section id={sections[0].id} aria-label={sections[0].label} className="mt-group grid h-96 place-items-center rounded-panel border border-line-subtle bg-surface-0">
        <span className="text-caption text-fg-tertiary">The preview arrives in phase 3</span>
      </section>
      {sections.slice(1).map((s) => (
        <section key={s.id} id={s.id} className="mt-24 flex min-h-64 scroll-mt-6 flex-col gap-related">
          <h2 className="text-heading-md text-fg-default">{s.label}</h2>
          <p className="text-body-sm text-fg-tertiary">Arrives in phase 4.</p>
        </section>
      ))}
    </article>
  );
}
