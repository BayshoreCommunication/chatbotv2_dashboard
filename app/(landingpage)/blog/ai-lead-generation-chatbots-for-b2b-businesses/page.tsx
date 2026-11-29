import type { Metadata } from "next";
import AiLeadGenerationChatbotsForB2bBusinesses from "@/components/static-blog/blogs/ai-lead-generation-chatbots-for-b2b-businesses";
import { SITE_URL } from "@/config/seo";

const PAGE_TITLE = "Best AI Lead Generation Chatbots for B2B Companies";
const PAGE_DESCRIPTION =
  "Contact forms make B2B buyers wait. See how AI lead generation chatbots qualify leads, book meetings, and grow Florida revenue. Five tools to compare.";
const CANONICAL_URL = `${SITE_URL}/blog/ai-lead-generation-chatbots-for-b2b-businesses`;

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
        url: `${SITE_URL}/assets/static-blog/ai-lead-generation-chatbots-for-b2b-businesses.webp`,
        width: 1200,
        height: 630,
        alt: "AI chatbot robot wearing a headset pointing to chat prompts beside a laptop showing a rising qualified leads graph.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    images: [
      `${SITE_URL}/assets/static-blog/ai-lead-generation-chatbots-for-b2b-businesses.webp`,
    ],
  },
};

export default function Page() {
  return <AiLeadGenerationChatbotsForB2bBusinesses />;
}
