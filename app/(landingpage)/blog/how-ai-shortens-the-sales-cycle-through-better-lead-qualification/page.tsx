import type { Metadata } from "next";
import HowAiShortensTheSalesCycleThroughBetterLeadQualification from "@/components/static-blog/blogs/how-ai-shortens-the-sales-cycle-through-better-lead-qualification";
import { SITE_URL } from "@/config/seo";

const PAGE_TITLE = "How AI Shortens the Sales Cycle for Florida Firms";
const PAGE_DESCRIPTION =
  "AI qualifies law firm leads on the spot by checking incident dates, venue, and urgency before booking. Slow intake kills viable Florida negligence claims.";
const CANONICAL_URL = `${SITE_URL}/blog/how-ai-shortens-the-sales-cycle-through-better-lead-qualification`;

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  alternates: {
    canonical: CANONICAL_URL,
  },
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    type: "article",
    url: CANONICAL_URL,
    images: [
      {
        url: `${SITE_URL}/assets/static-blog/how-ai-shortens-sales-cycle-through-better-lead-qualification.webp`,
        width: 1200,
        height: 630,
        alt: "AI chatbot robot sitting at a laptop pointing to a digital screen displaying leads, a lead qualification funnel, and a sales cycle chart.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    images: [
      `${SITE_URL}/assets/static-blog/how-ai-shortens-sales-cycle-through-better-lead-qualification.webp`,
    ],
  },
};

export default function Page() {
  return <HowAiShortensTheSalesCycleThroughBetterLeadQualification />;
}
