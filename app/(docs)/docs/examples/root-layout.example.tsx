// Installation's example of a root layout with <MotionRoot>: the page shows this file from the
// next line down (facts.ts reads it), so the type check and the rule check run on what it shows.
// Next's routing ignores it: only files named layout, page and the like make routes.
import { MotionRoot } from "@/components/ui/motion-root";
import "./globals.css";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <MotionRoot>{children}</MotionRoot>
      </body>
    </html>
  );
}
