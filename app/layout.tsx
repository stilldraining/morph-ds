import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";

import { MotionRoot } from "@/components/ui/motion-root";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "morph-ds",
  description: "Agent UI components for React, TypeScript and Tailwind, installed with npx morph-ds add.",
};

// Applies the saved surface tint before first paint to avoid a flash. The system is
// dark only; the single choice is near-black (default) or the violet-tinted variant.
const tintScript = `try{if(localStorage.getItem("surface-tint")==="violet-tint")document.documentElement.dataset.theme="violet-tint"}catch(e){}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: tintScript }} />
      </head>
      <body className="min-h-full">
        <MotionRoot>{children}</MotionRoot>
      </body>
    </html>
  );
}
