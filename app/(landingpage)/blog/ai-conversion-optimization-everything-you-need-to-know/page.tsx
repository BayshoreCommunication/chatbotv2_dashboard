import type { Metadata } from "next";
import AiConversionOptimizationEverythingYouNeedToKnow from "@/components/static-blog/blogs/ai-conversion-optimization-everything-you-need-to-know";
import { SITE_URL } from "@/config/seo";

const PAGE_TITLE = "AI Conversion Optimization: A Complete Guide";
const PAGE_DESCRIPTION =
  "Discover how AI conversion optimization improves website performance, personalizes customer experiences, and increases conversions.";
const CANONICAL_URL = `${SITE_URL}/blog/ai-conversion-optimization-everything-you-need-to-know`;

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
        url: `${SITE_URL}/assets/static-blog/goconverto-ai-conversion-optimization-complete-guide.webp`,
        width: 900,
        height: 459,
        alt: "Go Converto graphic illustrating AI conversion optimization on a laptop with A/B testing and higher conversion rates.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    images: [
      `${SITE_URL}/assets/static-blog/goconverto-ai-conversion-optimization-complete-guide.webp`,
    ],
  },
};

export default function Page() {
  return <AiConversionOptimizationEverythingYouNeedToKnow />;
}
