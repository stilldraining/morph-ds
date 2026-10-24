import { Toaster } from "@/components/ui/toast";

import { DocsShell } from "./docs-shell";

export default function ComponentsLayout({ children }: LayoutProps<"/components">) {
  return (
    <>
      <DocsShell>{children}</DocsShell>
      <Toaster />
    </>
  );
}
