import type { Metadata } from "next";
import HowAiChatbotsCaptureMoreLegalLeads from "@/components/static-blog/blogs/how-ai-chatbots-capture-more-legal-leads";
import { SITE_URL } from "@/config/seo";

const PAGE_TITLE = "How AI Chatbots Capture More Legal Leads in FL";
const PAGE_DESCRIPTION =
  "See how AI chatbots capture more legal leads for Florida law firms, from the first question to a booked consultation, with Go Converto's AI chatbot.";
const CANONICAL_URL = `${SITE_URL}/blog/how-ai-chatbots-capture-more-legal-leads`;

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
        url: `${SITE_URL}/assets/static-blog/goconverto-how-ai-chatbots-capture-more-legal-leads.webp`,
        width: 1200,
        height: 630,
        alt: "Go Converto graphic of an AI chatbot robot on a laptop capturing a personal injury lead beside a gavel and scales.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    images: [
      `${SITE_URL}/assets/static-blog/goconverto-how-ai-chatbots-capture-more-legal-leads.webp`,
    ],
  },
};

export default function Page() {
  return <HowAiChatbotsCaptureMoreLegalLeads />;
}
