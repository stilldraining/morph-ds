import { Toaster } from "@/components/ui/toast";

import { componentsNav } from "./components/pages";
import { DocsShell } from "./docs-shell";
import { docFacts } from "./docs/facts";
import { docsNav } from "./docs/pages";

// The Docs pages and the component pages share this layout, so the sidebar stays put between them.
export default function DocsLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <DocsShell docs={docsNav(docFacts())} components={componentsNav()}>
        {children}
      </DocsShell>
      <Toaster />
    </>
  );
}
