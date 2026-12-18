import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Confirm lead notifications",
  alternates: { canonical: "/verify-lead-email" },
  // One-time token page — no indexing value.
  robots: { index: false, follow: false },
};

export default function VerifyLeadEmailLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
