import { notFound } from "next/navigation";
import { Suspense } from "react";

import { DocPageView } from "../doc-page";
import { docFacts } from "../facts";
import { docsPages } from "../pages";

// Every Docs page but Introduction, which is /docs itself: a static list, as prerendering and the snapshot need.
export function generateStaticParams() {
  return docsPages(docFacts())
    .filter((p) => p.slug)
    .map((p) => ({ page: p.slug }));
}

// As the component pages do: reading the address waits on the request, so it sits inside a
// boundary; every listed page is prerendered whole, so the fallback is never seen there.
export default function DocsPage({ params }: PageProps<"/docs/[page]">) {
  return (
    <Suspense fallback={<article className="mx-auto w-full max-w-page px-gutter pt-6 md:px-16" />}>
      <Page params={params} />
    </Suspense>
  );
}

// Cached, so the page prerenders whole: a Code block's colouring reads the time while it renders.
async function Page({ params }: { params: PageProps<"/docs/[page]">["params"] }) {
  "use cache";
  const { page: slug } = await params;
  const page = docsPages(docFacts()).find((p) => p.slug === slug);
  // An address with no page (a typed one) is rendered on request, so it ends in the 404 page here.
  if (!page) notFound();
  return <DocPageView page={page} />;
}
