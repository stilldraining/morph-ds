import type { Metadata } from "next";

import { StageToaster } from "@/app/(docs)/components/[name]/stage-toaster";

// Every stage on one page, for reviewing them side by side. Not linked from the site and kept
// out of search results; npm run site:snapshot -- --only stages saves it for review.
export const metadata: Metadata = { title: "Morph Stages", robots: { index: false, follow: false } };

export default function StagesLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <StageToaster />
    </>
  );
}
