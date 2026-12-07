import type { Metadata } from "next";

// "use client" pages can't export metadata — this layout carries the
// noindex that robots.txt used to provide before its prefix-based
// disallow list was removed.
export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export default function CreateAssistentLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
