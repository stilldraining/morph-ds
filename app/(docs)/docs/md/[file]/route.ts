import { docFacts } from "../../facts";
import { toMarkdown } from "../../markdown";
import { docsPages } from "../../pages";

/*
 * Each docs page as Markdown, at /docs/md/<file>.md: what View as Markdown opens. Written from
 * the page's own data when the site is built, so it can't drift from the page.
 */
export function generateStaticParams() {
  return docsPages(docFacts()).map((p) => ({ file: `${p.file}.md` }));
}

export async function GET(_request: Request, { params }: RouteContext<"/docs/md/[file]">) {
  const { file } = await params;
  const page = docsPages(docFacts()).find((p) => `${p.file}.md` === file);
  if (!page) return new Response("No such page.\n", { status: 404, headers: { "content-type": "text/plain; charset=utf-8" } });
  return new Response(toMarkdown(page), { headers: { "content-type": "text/markdown; charset=utf-8" } });
}
