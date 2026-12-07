import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/accept-invite" },
  // One-time token page — no indexing value. Overrides the (landingpage)
  // layout's index: true now that robots.txt no longer disallows app routes.
  robots: { index: false, follow: false },
};

export default function AcceptInviteLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
