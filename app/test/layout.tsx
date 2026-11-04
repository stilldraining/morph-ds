import type { Metadata } from "next";

import { Toaster } from "@/components/ui/toast";

// Benches for npm run behaviour:test: each component in every case its tests need. Not
// linked from the site, not in the review snapshot, and kept out of search results.
export const metadata: Metadata = { title: "Test bench", robots: { index: false, follow: false } };

export default function BenchLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <main className="flex min-h-dvh flex-col items-start gap-section bg-surface-0 p-16 text-fg-default">{children}</main>
      <Toaster />
    </>
  );
}
