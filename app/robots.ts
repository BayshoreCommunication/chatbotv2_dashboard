import type { MetadataRoute } from "next";
import { SITE_URL } from "@/config/seo";

// robots.txt Disallow rules are prefix matching by protocol (RFC 9309) —
// there is no exact-match syntax. A bare "/ai" once blocked every "/ai-*"
// SEO landing page, so app routes are deliberately NOT disallowed here.
// Pages that must stay out of the index are handled with noindex metadata
// instead: app/(dashboard)/layout.tsx, the auth pages, and the checkout /
// chatbot / create-assistent layouts. Only /api/ stays disallowed — no
// public route starts with "/api/", so that prefix can never collide, and
// it keeps bots from triggering API endpoints.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/"],
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
