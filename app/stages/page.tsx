import { components, pages } from "../(docs)/components/pages";
import { Stage } from "../(docs)/components/[name]/stage";

/**
 * Every component's stage, in the sidebar's order, two to a row where there's room: each one
 * the same Stage as on the component's page, on the same raised panel, and as fully working.
 */
export default function StagesPage() {
  const staged = components.filter((c) => pages[c.slug]?.preview);
  return (
    <main className="min-h-dvh bg-surface-1 px-gutter pt-12 pb-24 md:px-16">
      <header className="flex flex-col gap-related">
        <h1 className="text-title-md text-fg-default">Stages</h1>
        <p className="text-body-md text-fg-secondary">{staged.length} components, each on its own stage.</p>
      </header>
      <div className="mt-section grid grid-cols-1 gap-x-group gap-y-section xl:grid-cols-2">
        {staged.map((c) => (
          <section key={c.slug} aria-labelledby={`stage-${c.slug}`} className="flex min-w-0 flex-col">
            <h2 id={`stage-${c.slug}`} className="text-label-md text-fg-default">
              {c.name}
            </h2>
            <Stage slug={c.slug} name={c.name} docs={pages[c.slug].preview!} />
          </section>
        ))}
      </div>
    </main>
  );
}
