"use client";

import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useInView, motion } from "framer-motion";
import {
  HiOutlineCheckCircle,
  HiOutlineCalendar,
  HiOutlineClock,
  HiOutlineSparkles,
  HiOutlineChartBar,
  HiChevronDown,
  HiArrowRight,
  HiOutlineChatBubbleLeftRight,
  HiOutlineExclamationTriangle,
  HiOutlineMapPin,
} from "react-icons/hi2";
import { FaQuoteLeft } from "react-icons/fa";
import CTABanner from "@/components/shared/CTABanner";
import Container from "@/components/shared/Container";
import PageHero from "@/components/shared/PageHero";
import BlogPostShell from "@/components/static-blog/BlogPostShell";

function AnimatedCounter({
  target,
  prefix = "",
  suffix = "",
  duration = 1600,
  decimals = 0,
}: {
  target: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
  decimals?: number;
}) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-40px" });

  useEffect(() => {
    if (!isInView) return;
    let startTime: number | null = null;
    let frameId: number;

    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const ease = 1 - Math.pow(1 - progress, 3);
      setCount(Number((ease * target).toFixed(decimals)));

      if (progress < 1) {
        frameId = requestAnimationFrame(step);
      } else {
        setCount(target);
      }
    };

    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [isInView, target, duration, decimals]);

  return (
    <span ref={ref}>
      {prefix}
      {decimals > 0 ? count.toFixed(decimals) : count}
      {suffix}
    </span>
  );
}

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      "@id":
        "https://www.goconverto.com/blog/ai-lead-generation-chatbots-for-b2b-businesses#breadcrumb",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://www.goconverto.com/",
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Blog",
          "item": "https://www.goconverto.com/blog",
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "AI Lead Generation Chatbots for B2B Businesses",
          "item":
            "https://www.goconverto.com/blog/ai-lead-generation-chatbots-for-b2b-businesses",
        },
      ],
    },
    {
      "@type": "BlogPosting",
      "@id":
        "https://www.goconverto.com/blog/ai-lead-generation-chatbots-for-b2b-businesses#blogposting",
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id":
          "https://www.goconverto.com/blog/ai-lead-generation-chatbots-for-b2b-businesses",
      },
      "headline": "AI Lead Generation Chatbots for B2B Businesses",
      "name": "Best AI Lead Generation Chatbots for B2B Companies",
      "description":
        "Contact forms make B2B buyers wait. See how AI lead generation chatbots qualify leads, book meetings, and grow Florida revenue. Five tools to compare.",
      "url": "https://www.goconverto.com/blog/ai-lead-generation-chatbots-for-b2b-businesses",
      "image": {
        "@type": "ImageObject",
        "url":
          "https://www.goconverto.com/assets/static-blog/ai-lead-generation-chatbots-for-b2b-businesses.webp",
      },
      "isPartOf": {
        "@type": "Blog",
        "@id": "https://www.goconverto.com/blog#blog",
        "name": "Go Converto Blog",
        "url": "https://www.goconverto.com/blog",
      },
      "about": {
        "@type": "Thing",
        "name": "AI Lead Generation Chatbots for B2B Businesses",
      },
      "keywords": [
        "AI Lead Generation Chatbots for B2B Businesses",
        "B2B AI chatbots",
        "B2B lead generation chatbot",
        "conversational AI B2B sales",
        "Florida B2B chatbot",
        "automated lead qualification",
        "Go Converto",
      ],
      "author": {
        "@type": "Person",
        "name": "Salman H Saikote",
        "url": "https://www.bayshorecommunication.com/",
      },
      "publisher": {
        "@type": "Organization",
        "name": "Go Converto",
        "url": "https://www.goconverto.com/",
      },
      "datePublished": "2026-11-29",
      "dateModified": "2026-11-29",
      "inLanguage": "en-US",
    },
    {
      "@type": "FAQPage",
      "@id":
        "https://www.goconverto.com/blog/ai-lead-generation-chatbots-for-b2b-businesses#faq",
      "url": "https://www.goconverto.com/blog/ai-lead-generation-chatbots-for-b2b-businesses",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Will my AI chatbot replace my SDR team?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text":
              "No! You’ll be free to spend your time speaking to people who can really be closed by having the chatbot do the initial outreach and qualification.",
          },
        },
        {
          "@type": "Question",
          "name": "Can AI chatbots integrate with CRM?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text":
              "Most do. Go Converto offers CRM and social media integrations on its Professional and Advanced plans, and custom integrations on Enterprise.",
          },
        },
        {
          "@type": "Question",
          "name": "How long does chatbot setup take?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text":
              "Go Converto goes live in minutes because it scans your website to train itself. More enterprise platforms will generally take longer.",
          },
        },
        {
          "@type": "Question",
          "name": "Do I need to tell people they’re speaking to AI?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text":
              "Yes. It’s good practice to be transparent and there are some state laws in place that require you to. Please check with your counsel for specifics.",
          },
        },
      ],
    },
  ],
};

const platformComparisonRows = [
  {
    chatbot: "Go Converto",
    bestFit: "B2B sites that want a trained chatbot live fast",
    pricing: "Plans from $42 a month billed annually, 14 day free trial",
    watchFor: "Monthly visitor caps on each plan before Enterprise",
  },
  {
    chatbot: "Intercom Fin",
    bestFit: "Teams where support and sales share one inbox",
    pricing: "Seats plus about $0.99 per resolution",
    watchFor: "Usage fees climb as conversation volume grows",
  },
  {
    chatbot: "HubSpot Breeze",
    bestFit: "Companies already running HubSpot CRM",
    pricing: "Usage based, layered on HubSpot tiers",
    watchFor: "Best value only if HubSpot is your home base",
  },
  {
    chatbot: "Qualified Piper (Salesforce)",
    bestFit: "Enterprise Salesforce shops with account based marketing",
    pricing: "Enterprise quote",
    watchFor: "Salesforce dependency and a heavier rollout",
  },
  {
    chatbot: "Salesloft Chat Agents",
    bestFit: "Existing Salesloft customers",
    pricing: "Quote based",
    watchFor: "The standalone Drift brand is winding down",
  },
];

const salesCycleRows = [
  {
    stage: "Early research",
    asks: "“Does this solve my problem?”",
    does: "Answers from your own pages and offers a short fit check",
  },
  {
    stage: "Evaluation",
    asks: "“How do pricing and integrations work?”",
    does: "Explains plans, flags integrations, captures contact details with consent",
  },
  {
    stage: "Committee alignment",
    asks: "“What can I send my CFO?”",
    does: "Points to the right pages and books a call with the right rep",
  },
  {
    stage: "Late stage validation",
    asks: "“Who can answer security and contract questions?”",
    does: "Hands off to a human with the full transcript attached",
  },
];

const formResponseBars = [
  {
    label: "Within 1 hour",
    value: 37,
    heightPct: "92.5%",
    barClass: "bg-gradient-to-t from-primary-dark to-primary",
    textClass: "text-primary-dark",
  },
  {
    label: "1 to 24 hours",
    value: 16,
    heightPct: "40%",
    barClass: "bg-thunder-black",
    textClass: "text-thunder-black",
  },
  {
    label: "More than 24 hours",
    value: 24,
    heightPct: "60%",
    barClass: "bg-thunder-black",
    textClass: "text-thunder-black",
  },
  {
    label: "Never responded",
    value: 23,
    heightPct: "57.5%",
    barClass: "bg-orange-500",
    textClass: "text-orange-600",
  },
];

export default function AiLeadGenerationChatbotsForB2bBusinesses() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const faqData = [
    {
      q: "Will my AI chatbot replace my SDR team?",
      a: "No! You’ll be free to spend your time speaking to people who can really be closed by having the chatbot do the initial outreach and qualification.",
    },
    {
      q: "Can AI chatbots integrate with CRM?",
      a: "Most do. Go Converto offers CRM and social media integrations on its Professional and Advanced plans, and custom integrations on Enterprise.",
    },
    {
      q: "How long does chatbot setup take?",
      a: "Go Converto goes live in minutes because it scans your website to train itself. More enterprise platforms will generally take longer.",
    },
    {
      q: "Do I need to tell people they’re speaking to AI?",
      a: "Yes. It’s good practice to be transparent and there are some state laws in place that require you to. Please check with your counsel for specifics.",
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd),
        }}
      />

      {/* --- Page Hero & Breadcrumb --- */}
      <PageHero
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Blog", href: "/blog" },
          { label: "AI Lead Generation Chatbots for B2B Businesses" },
        ]}
        title="AI Lead Generation Chatbots for B2B Businesses"
        image="/assets/static-blog/ai-lead-generation-chatbots-for-b2b-businesses.webp"
        imageAlt="AI chatbot robot wearing a headset pointing to chat prompts beside a laptop showing a rising qualified leads graph."
      />

      <article className="bg-white py-10 lg:py-16 text-gray-800 antialiased">
        <Container>
          <BlogPostShell slug="ai-lead-generation-chatbots-for-b2b-businesses">

            {/* --- Meta Header --- */}
            <div className="mb-8 border-b border-gray-100 pb-8">
              <div className="flex flex-wrap items-center gap-3 mb-4">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-primary-dark">
                  <HiOutlineChatBubbleLeftRight className="h-3.5 w-3.5" />
                  Go Converto | B2B Lead Generation Guide
                </span>
                <span className="text-xs font-medium text-gray-500">
                  Conversational Sales &amp; Pipeline Acceleration
                </span>
              </div>

              <h1 className="text-3xl font-extrabold tracking-tight text-thunder-black sm:text-4xl lg:text-5xl leading-tight mb-4 text-left">
                AI Lead Generation Chatbots for B2B Businesses
              </h1>

              <div className="flex flex-wrap items-center justify-between gap-4 text-sm text-gray-600">
                <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-gray-500">
                  <span className="flex items-center gap-1">
                    <HiOutlineCalendar className="h-4 w-4 text-primary" />
                    Published: November 29, 2026
                  </span>
                  <span className="flex items-center gap-1">
                    <HiOutlineClock className="h-4 w-4 text-primary" />
                    Updated: November 29, 2026
                  </span>
                  <span className="rounded-md bg-gray-100 px-2 py-1 text-xs font-medium text-gray-600">
                    8 min read
                  </span>
                </div>
              </div>
            </div>

            {/* --- Main Image Section --- */}
            <div className="mb-10 overflow-hidden rounded-2xl border border-gray-100 bg-gray-50 shadow-md">
              <div className="w-full relative overflow-hidden bg-gray-900">
                <Image
                  src="/assets/static-blog/ai-lead-generation-chatbots-for-b2b-businesses.webp"
                  alt="AI chatbot robot wearing a headset pointing to chat prompts beside a laptop showing a rising qualified leads graph."
                  title="AI Lead Generation Chatbots for B2B Businesses"
                  width={1200}
                  height={675}
                  priority
                  loading="eager"
                  className="w-full h-auto object-contain rounded-t-2xl max-h-[500px]"
                  sizes="(max-width: 1024px) 100vw, 896px"
                />
              </div>
              <div className="p-4 bg-gray-50 border-t border-gray-100">
                <p className="text-xs sm:text-sm text-gray-600 font-medium italic text-center">
                  Caption: Use 24/7 AI chatbots to engage B2B website visitors, qualify prospects automatically, and increase conversions.
                </p>
                <p className="mt-1 text-xs text-gray-500 text-center">
                  Description: Discover how AI lead generation chatbots help B2B businesses capture, auto-qualify, and convert high-quality prospects around the clock.
                </p>
              </div>
            </div>

            {/* --- Lead Paragraph --- */}
            <div className="mb-8 rounded-xl bg-blue-50/60 p-6 border-l-4 border-primary">
              <p className="text-base sm:text-lg leading-relaxed font-medium text-gray-800 text-justify">
                AI Chatbots are a brilliant way for B2B organisations to provide instant responses to buyer questions whilst also qualifying and scheduling appointments. They offer more than basic contact forms as today&apos;s buyers conduct their own research, have decision making committees and will lose interest if they have to wait.
              </p>
            </div>

            {/* --- Key Points Section --- */}
            <div className="mb-12 rounded-2xl border border-primary/20 bg-gradient-to-br from-primary/5 via-white to-blue-50/30 p-6 sm:p-8 shadow-sm">
              <h2 className="mb-4 flex items-center gap-2 text-xl font-bold text-thunder-black uppercase tracking-wide border-b border-primary/10 pb-3 text-left">
                <HiOutlineSparkles className="h-6 w-6 text-primary" />
                KEY POINTS
              </h2>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                {[
                  "Contact forms ask buyers to wait. Chatbots will give support in the blink of an eye to your buyers.",
                  "Top B2B Chatbots can qualify, route and schedule.",
                  "There are 5 platforms worth trying out in 2026, from simple to enterprise.",
                  "Businesses based in Florida will see the most benefit from off hours coverage and territory aware routing.",
                  "Most failed rollouts trace back to stale training data and weak human handoffs.",
                ].map((point, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <HiOutlineCheckCircle className="mt-1 h-5 w-5 shrink-0 text-primary" />
                    <span className="text-sm font-medium leading-relaxed text-gray-700 text-left">
                      {point}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* --- Intro Paragraph --- */}
            <section className="mb-12">
              <div className="space-y-4 text-base leading-relaxed text-gray-700">
                <p className="text-justify">
                  <span className="float-left mr-3 text-5xl font-extrabold leading-none text-primary">
                    L
                  </span>
                  et&apos;s start with something every B2B marketer already half knows. The contact form on your website is a silent little graveyard. Prospects arrive, squint at five required fields, and wander off to a competitor&apos;s page. Go Converto, the Tampa based AI chatbot at the center of this review, was built to plug exactly that leak, so I&apos;ll be upfront that I lean its way. Still, a smart buyer deserves the full map, including the spots where other platforms beat it.
                </p>
              </div>
            </section>

            {/* --- Section 1: Traditional contact forms failing modern B2B buyers --- */}
            <section className="mb-12">
              <h2 className="mb-4 text-2xl sm:text-3xl font-extrabold text-thunder-black tracking-tight text-left">
                Traditional contact forms failing modern B2B buyers
              </h2>

              {/* 4 Stat Benchmark Boxes */}
              <div className="my-8 rounded-2xl border border-gray-200 bg-gray-50 p-6 shadow-sm">
                <div className="mb-4 text-xs font-bold tracking-widest text-primary-dark uppercase flex items-center gap-1.5">
                  <HiOutlineChartBar className="h-4 w-4" />
                  MODERN B2B BUYER BENCHMARKS
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-center">
                  <div className="rounded-xl bg-white p-5 shadow-sm border border-gray-100 flex flex-col justify-between">
                    <div className="text-3xl font-black text-primary-dark my-1">
                      <AnimatedCounter target={67} suffix="%" />
                    </div>
                    <div className="mt-1 text-xs text-gray-600 leading-snug">
                      of B2B buyers prefer a rep free experience
                    </div>
                    <div className="mt-2 text-[11px] font-semibold italic text-gray-400">
                      Gartner, March 2026
                    </div>
                  </div>

                  <div className="rounded-xl bg-white p-5 shadow-sm border border-gray-100 flex flex-col justify-between">
                    <div className="text-3xl font-black text-blue-600 my-1">
                      <AnimatedCounter target={45} suffix="%" />
                    </div>
                    <div className="mt-1 text-xs text-gray-600 leading-snug">
                      used AI during a recent purchase
                    </div>
                    <div className="mt-2 text-[11px] font-semibold italic text-gray-400">
                      Gartner, March 2026
                    </div>
                  </div>

                  <div className="rounded-xl bg-white p-5 shadow-sm border border-gray-100 flex flex-col justify-between">
                    <div className="text-3xl font-black text-emerald-600 my-1">
                      <AnimatedCounter target={17} suffix="%" />
                    </div>
                    <div className="mt-1 text-xs text-gray-600 leading-snug">
                      of total buying time is spent with suppliers
                    </div>
                    <div className="mt-2 text-[11px] font-semibold italic text-gray-400">
                      Gartner buying journey
                    </div>
                  </div>

                  <div className="rounded-xl bg-white p-5 shadow-sm border border-gray-100 flex flex-col justify-between">
                    <div className="text-3xl font-black text-thunder-black my-1">
                      6 to 10
                    </div>
                    <div className="mt-1 text-xs text-gray-600 leading-snug">
                      decision makers in a typical complex purchase
                    </div>
                    <div className="mt-2 text-[11px] font-semibold italic text-gray-400">
                      Gartner buying journey
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-4 text-base leading-relaxed text-gray-700">
                <p className="text-justify">
                  Read those four boxes slowly. Two come from Gartner&apos;s{" "}
                  <a
                    href="https://www.gartner.com/en/newsroom/press-releases/2026-03-09-gartner-sales-survey-finds-67-percent-of-b2b-buyers-prefer-a-rep-free-experience"
                    target="_blank"
                    rel="nofollow noopener noreferrer"
                    className="font-bold text-primary-dark hover:underline"
                  >
                    March 2026 buyer survey
                  </a>
                  , and two from its{" "}
                  <a
                    href="https://www.gartner.com/en/sales-service/insights/b2b-buying-journey"
                    target="_blank"
                    rel="nofollow noopener noreferrer"
                    className="font-bold text-primary-dark hover:underline"
                  >
                    buying journey research
                  </a>
                  . Today&apos;s B2B buyer isn&apos;t lost, shy, or lazy. She&apos;s efficient, and she has learned that the first human conversation is usually a pitch wearing a question mark. Behind her sits a whole committee, each member carrying a different worry, and a form asks every one of them to queue politely.
                </p>

                <p className="text-justify">
                  Then there&apos;s the wait. A{" "}
                  <a
                    href="https://hbr.org/2011/03/the-short-life-of-online-sales-leads"
                    target="_blank"
                    rel="nofollow noopener noreferrer"
                    className="font-bold text-primary-dark hover:underline"
                  >
                    Harvard Business Review analysis of 1.25 million leads
                  </a>{" "}
                  found that companies reaching out within an hour were nearly seven times likelier to qualify a lead than those who waited one more hour. Against companies that waited a full day, the edge topped sixty times. Forms feed queues. Queues feed Monday mornings. Monday mornings are where interest goes to expire.
                </p>
              </div>

              {/* Chart 1: Vertical Bar Chart - What happens after a B2B web form is submitted */}
              <div
                className="my-8 rounded-2xl border border-gray-200 bg-white p-6 sm:p-8 shadow-md"
                role="img"
                aria-label="Vertical bar chart of how fast companies replied to a web inquiry"
              >
                <h3 className="text-base sm:text-lg font-extrabold text-thunder-black text-left mb-1">
                  What happens after a B2B web form is submitted
                </h3>
                <p className="text-xs text-gray-500 text-left mb-6">
                  Share of companies tested by lead response window
                </p>

                <div className="relative h-56 sm:h-64 grid grid-cols-4 items-end gap-3 sm:gap-8 border-b border-gray-300 px-2 sm:px-6 pt-8">
                  <div className="absolute inset-x-0 bottom-[75%] border-t border-dashed border-gray-200 pointer-events-none" />
                  <div className="absolute inset-x-0 bottom-[50%] border-t border-dashed border-gray-200 pointer-events-none" />
                  <div className="absolute inset-x-0 bottom-[25%] border-t border-dashed border-gray-200 pointer-events-none" />

                  {formResponseBars.map((bar, idx) => (
                    <div
                      key={bar.label}
                      className="flex flex-col items-center h-full justify-end"
                    >
                      <span
                        className={`mb-2 text-sm sm:text-lg font-black ${bar.textClass}`}
                      >
                        <AnimatedCounter target={bar.value} suffix="%" />
                      </span>
                      <motion.div
                        initial={{ height: "0%" }}
                        whileInView={{ height: bar.heightPct }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.85 + idx * 0.1, ease: "easeOut" }}
                        className={`w-full max-w-[96px] rounded-t-xl shadow-sm ${bar.barClass}`}
                      />
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-4 gap-3 sm:gap-8 mt-3 text-center px-2 sm:px-6">
                  {formResponseBars.map((bar) => (
                    <div
                      key={bar.label}
                      className="text-[11px] sm:text-xs font-semibold text-gray-700 leading-snug"
                    >
                      {bar.label}
                    </div>
                  ))}
                </div>

                <p className="mt-5 text-center text-xs text-gray-500 italic">
                  Source Harvard Business Review, The Short Life of Online Sales Leads (2011 test). Older data, but if your own follow up takes a day, you&apos;re standing inside it.
                </p>
              </div>

              <div className="space-y-4 text-base leading-relaxed text-gray-700">
                <p className="text-justify">
                  A chatbot flips the order. It answers the pricing question, the integration question, the &ldquo;do you work with companies my size&rdquo; question, and only then asks who&apos;s talking. Platforms built for this read intent while the conversation unfolds, a pattern we dig into in our guide on{" "}
                  <Link
                    href="/blog/how-ai-identifies-high-intent-leads-automatically"
                    className="font-bold text-primary-dark hover:underline"
                  >
                    how AI identifies high intent leads automatically
                  </Link>
                  . The buyer gets momentum. Your team gets context. Nobody gets a form.
                </p>
              </div>
            </section>

            {/* --- Section 2: Which 5 B2B chatbots will actually bring you leads? --- */}
            <section className="mb-12">
              <h2 className="mb-4 text-2xl sm:text-3xl font-extrabold text-thunder-black tracking-tight text-left">
                Which 5 B2B chatbots will actually bring you leads?
              </h2>
              <div className="space-y-4 text-base leading-relaxed text-gray-700">
                <p className="text-justify">
                  This category rearranged itself in 2026. Drift, once the face of conversational marketing, is being folded into Salesloft&apos;s Chat Agents. Salesforce agreed to buy Qualified and its Piper agent. Pricing drifted from seats toward outcomes. Treat the table below as a snapshot, because snapshots wilt fast in this market, like a gardenia in August.
                </p>
              </div>

              {/* 5 B2B Chatbots Comparison Table */}
              <div className="my-8 overflow-hidden rounded-2xl border border-gray-200 shadow-sm">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm text-gray-700 border-collapse min-w-[680px]">
                    <thead>
                      <tr className="bg-thunder-black text-white text-xs uppercase tracking-wider">
                        <th className="p-4 font-bold w-1/5">Chatbot</th>
                        <th className="p-4 font-bold w-[28%]">Best fit</th>
                        <th className="p-4 font-bold bg-primary-dark w-[26%]">Pricing shape</th>
                        <th className="p-4 font-bold w-[26%]">Watch for</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {platformComparisonRows.map((row, idx) => (
                        <tr
                          key={row.chatbot}
                          className={`${
                            idx === 0
                              ? "bg-primary/5"
                              : idx % 2 === 0
                              ? "bg-white"
                              : "bg-gray-50/40"
                          } hover:bg-gray-50/80 transition-colors`}
                        >
                          <td className="p-4 font-bold text-thunder-black">{row.chatbot}</td>
                          <td className="p-4 text-gray-700">{row.bestFit}</td>
                          <td className="p-4 font-medium text-gray-900 bg-primary/5">
                            {row.pricing}
                          </td>
                          <td className="p-4 text-gray-700">{row.watchFor}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="space-y-4 text-base leading-relaxed text-gray-700">
                <p className="text-justify font-semibold text-thunder-black">
                  Here&apos;s my take, and yes, it tilts.
                </p>
              </div>

              {/* 5 Platform Breakdown List */}
              <div className="my-6 rounded-2xl border border-gray-200 bg-white p-6 sm:p-8 shadow-sm">
                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <HiOutlineCheckCircle className="mt-1 h-5 w-5 shrink-0 text-primary-dark" />
                    <p className="text-sm sm:text-base leading-relaxed text-gray-700 text-justify">
                      <strong className="text-thunder-black font-bold">Go Converto.</strong> If your website is where buyers learn about you, this is the quickest path from nothing to a working lead capture agent. Paste a URL and it scans your pages, trains itself, and starts answering without a developer. It captures leads without forms, lets your team take over a live chat, and books through Calendly. Software vendors get a ready{" "}
                      <Link
                        href="/industries/tech-company"
                        className="font-bold text-primary-dark hover:underline"
                      >
                        tech company setup
                      </Link>{" "}
                      that fields pricing and integration questions the moment a prospect lands.
                    </p>
                  </li>
                  <li className="flex items-start gap-3">
                    <HiOutlineCheckCircle className="mt-1 h-5 w-5 shrink-0 text-primary-dark" />
                    <p className="text-sm sm:text-base leading-relaxed text-gray-700 text-justify">
                      <strong className="text-thunder-black font-bold">Qualified Piper.</strong> The heavyweight. If Salesforce runs your revenue stack and you play account based marketing, this is the most complete answer in the lineup, and it&apos;s scoped like one.
                    </p>
                  </li>
                  <li className="flex items-start gap-3">
                    <HiOutlineCheckCircle className="mt-1 h-5 w-5 shrink-0 text-primary-dark" />
                    <p className="text-sm sm:text-base leading-relaxed text-gray-700 text-justify">
                      <strong className="text-thunder-black font-bold">Intercom Fin.</strong> Built on a reputation for resolving support questions from your help content. Check that your sales questions get the same polish before you commit.
                    </p>
                  </li>
                  <li className="flex items-start gap-3">
                    <HiOutlineCheckCircle className="mt-1 h-5 w-5 shrink-0 text-primary-dark" />
                    <p className="text-sm sm:text-base leading-relaxed text-gray-700 text-justify">
                      <strong className="text-thunder-black font-bold">HubSpot Breeze.</strong> If HubSpot is your CRM, switch this on before buying anything else. Then see what gaps remain.
                    </p>
                  </li>
                  <li className="flex items-start gap-3">
                    <HiOutlineCheckCircle className="mt-1 h-5 w-5 shrink-0 text-primary-dark" />
                    <p className="text-sm sm:text-base leading-relaxed text-gray-700 text-justify">
                      <strong className="text-thunder-black font-bold">Salesloft Chat Agents.</strong> I wouldn&apos;t start a fresh project on the Drift lineage. Current Salesloft customers can ride it out, and everyone else has cleaner options.
                    </p>
                  </li>
                </ul>
              </div>

              {/* CTA Box: SEE IT ON YOUR OWN SITE */}
              <div className="my-10 rounded-2xl bg-gradient-to-r from-primary-dark via-primary to-blue-600 p-6 sm:p-8 text-white shadow-xl text-center sm:text-left flex flex-col sm:flex-row items-center justify-between gap-6">
                <div className="space-y-1.5">
                  <span className="inline-block text-[11px] font-extrabold uppercase tracking-widest text-blue-100">
                    SEE IT ON YOUR OWN SITE
                  </span>
                  <h2 className="text-xl sm:text-2xl font-bold text-white">
                    Curious how it handles your visitors?
                  </h2>
                </div>
                <Link
                  href="/start-free-trial"
                  className="shrink-0 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-extrabold text-primary-dark shadow-md transition-all hover:bg-gray-100 hover:scale-105"
                >
                  Start your free trial
                  <HiArrowRight className="h-4 w-4 shrink-0" />
                </Link>
              </div>
            </section>

            {/* --- Section 3: Florida B2B companies started using chatbots to grow local revenue --- */}
            <section className="mb-12">
              <h2 className="mb-4 text-2xl sm:text-3xl font-extrabold text-thunder-black tracking-tight text-left">
                Florida B2B companies started using chatbots to grow local revenue
              </h2>

              {/* Chart 2: Range chart of business AI use in Florida and the United States */}
              <div
                className="my-8 rounded-2xl border border-gray-200 bg-white p-5 sm:p-8 shadow-md"
                role="img"
                aria-label="Range chart of business AI use in Florida and the United States"
              >
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">
                  <div>
                    <h3 className="text-base sm:text-lg font-extrabold text-thunder-black text-left">
                      Share of employer businesses using AI
                    </h3>
                    <p className="text-xs text-gray-500 text-left">
                      Florida vs. All U.S. businesses (15% to 35% range)
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-gray-700">
                    <span className="inline-flex items-center gap-1.5">
                      <span className="h-3 w-5 rounded-full bg-thunder-black inline-block" />
                      First 2026 survey to latest round
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <span className="h-3 w-3 rotate-45 border-2 border-orange-500 bg-white inline-block" />
                      Expect to use within six months
                    </span>
                  </div>
                </div>

                <div className="space-y-8 py-2">
                  {/* Florida businesses: 20.0% -> 28.2% ... 32.4% */}
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm font-bold text-thunder-black">
                      <span className="inline-flex items-center gap-1.5">
                        <HiOutlineMapPin className="h-4 w-4 text-primary-dark" />
                        Florida businesses
                      </span>
                      <span className="text-xs font-semibold text-gray-600">
                        20.0% &rarr; <span className="text-primary-dark font-extrabold">28.2%</span>{" "}
                        <span className="text-orange-600 font-bold">(32.4% expected)</span>
                      </span>
                    </div>
                    <div className="relative h-9 w-full rounded-xl bg-gray-50 border border-gray-200">
                      {/* Dashed projection to 32.4% (left 66%, width 21%) */}
                      <div
                        className="absolute top-1/2 -translate-y-1/2 border-t-2 border-dashed border-orange-500"
                        style={{ left: "66%", width: "21%" }}
                      />
                      {/* Range pill 20.0% to 28.2% (left 25%, width 41%) */}
                      <motion.div
                        initial={{ scaleX: 0 }}
                        whileInView={{ scaleX: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.9, ease: "easeOut" }}
                        style={{ left: "25%", width: "41%", originX: 0 }}
                        className="absolute top-1.5 bottom-1.5 rounded-full bg-gradient-to-r from-primary-dark to-primary shadow-sm"
                      />
                      {/* Diamond marker at 32.4% (left 87%) */}
                      <div
                        className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 h-4 w-4 rotate-45 border-2 border-orange-500 bg-white shadow-sm"
                        style={{ left: "87%" }}
                        title="32.4% expect to use within six months"
                      />
                    </div>
                  </div>

                  {/* All U.S. businesses: 17.7% -> 23.8% ... 27.6% */}
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm font-bold text-thunder-black">
                      <span>All U.S. businesses</span>
                      <span className="text-xs font-semibold text-gray-600">
                        17.7% &rarr; <span className="text-thunder-black font-extrabold">23.8%</span>{" "}
                        <span className="text-orange-600 font-bold">(27.6% expected)</span>
                      </span>
                    </div>
                    <div className="relative h-9 w-full rounded-xl bg-gray-50 border border-gray-200">
                      {/* Dashed projection to 27.6% (left 44%, width 19%) */}
                      <div
                        className="absolute top-1/2 -translate-y-1/2 border-t-2 border-dashed border-orange-500"
                        style={{ left: "44%", width: "19%" }}
                      />
                      {/* Range pill 17.7% to 23.8% (left 13.5%, width 30.5%) */}
                      <motion.div
                        initial={{ scaleX: 0 }}
                        whileInView={{ scaleX: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.9, delay: 0.15, ease: "easeOut" }}
                        style={{ left: "13.5%", width: "30.5%", originX: 0 }}
                        className="absolute top-1.5 bottom-1.5 rounded-full bg-thunder-black shadow-sm"
                      />
                      {/* Diamond marker at 27.6% (left 63%) */}
                      <div
                        className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 h-4 w-4 rotate-45 border-2 border-orange-500 bg-white shadow-sm"
                        style={{ left: "63%" }}
                        title="27.6% expect to use within six months"
                      />
                    </div>
                  </div>
                </div>

                {/* X-Axis Labels */}
                <div className="mt-3 flex justify-between border-t border-gray-200 pt-2 text-[11px] sm:text-xs font-medium text-gray-500">
                  <span>15%</span>
                  <span>20%</span>
                  <span>25%</span>
                  <span>30%</span>
                  <span>35%</span>
                </div>

                <p className="mt-4 text-center text-xs text-gray-500 italic">
                  Source U.S. Census Bureau, Business Trends and Outlook Survey. Florida runs from the first 2026 survey to the Aug 24 to Sep 6 round.
                </p>
              </div>

              <div className="space-y-4 text-base leading-relaxed text-gray-700">
                <p className="text-justify">
                  Florida sits near the top of the national chart for business AI use, and its lead keeps widening, according to the Census Bureau&apos;s{" "}
                  <a
                    href="https://www.census.gov/programs-surveys/btos.html"
                    target="_blank"
                    rel="nofollow noopener noreferrer"
                    className="font-bold text-primary-dark hover:underline"
                  >
                    Business Trends and Outlook Survey
                  </a>
                  . That tells me the early adopter jitters are gone. What remains is a plain competitive question. If the Tampa cybersecurity reseller down the road answers at 9pm and you answer Tuesday, buyers notice. They notice quietly and they sign elsewhere.
                </p>

                <p className="text-justify font-semibold text-thunder-black">
                  Three Florida patterns are worth borrowing.
                </p>
              </div>

              <div className="my-6 rounded-2xl border border-gray-200 bg-gray-50 p-6 sm:p-8 shadow-sm">
                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <HiOutlineCheckCircle className="mt-1 h-5 w-5 shrink-0 text-primary-dark" />
                    <p className="text-sm sm:text-base leading-relaxed text-gray-700 text-justify">
                      <strong className="text-thunder-black font-bold">Territory triage.</strong> Say a Jacksonville roofing supplier has the chatbot ask for the job site county first. Duval inquiries go to one rep, Orange County to another, and every lead lands with the person who actually covers that ground.
                    </p>
                  </li>
                  <li className="flex items-start gap-3">
                    <HiOutlineCheckCircle className="mt-1 h-5 w-5 shrink-0 text-primary-dark" />
                    <p className="text-sm sm:text-base leading-relaxed text-gray-700 text-justify">
                      <strong className="text-thunder-black font-bold">Storm season coverage.</strong> When Hurricane season hits, people close their offices, hang up their shutters and stop using their phones. You can use a chatbot to keep your qualified leads conversing.
                    </p>
                  </li>
                  <li className="flex items-start gap-3">
                    <HiOutlineCheckCircle className="mt-1 h-5 w-5 shrink-0 text-primary-dark" />
                    <p className="text-sm sm:text-base leading-relaxed text-gray-700 text-justify">
                      <strong className="text-thunder-black font-bold">Two clocks, lumpy seasons.</strong> The Panhandle runs on Central time and the rest of the state on Eastern, while trade show and snowbird seasons make inquiry volume come in waves. A chatbot shrugs at all of it.
                    </p>
                  </li>
                </ul>
              </div>

              <div className="space-y-4 text-base leading-relaxed text-gray-700">
                <p className="text-justify">
                  Professional services firms in Miami and Tampa can run the same play. Go Converto&apos;s{" "}
                  <Link
                    href="/industries/consultancy"
                    className="font-bold text-primary-dark hover:underline"
                  >
                    consultancy flow
                  </Link>{" "}
                  opens with discovery questions, so every call on a partner&apos;s calendar arrives already qualified. One practical tip for bilingual markets. Ask any vendor how it handles Spanish before you sign, then test it during the trial. And since Go Converto is based in Tampa, your onboarding questions land on Eastern time, not 3 zones away.
                </p>
              </div>
            </section>

            {/* --- Section 4: Can conversational AI shorten a long B2B sales cycle? --- */}
            <section className="mb-12">
              <h2 className="mb-4 text-2xl sm:text-3xl font-extrabold text-thunder-black tracking-tight text-left">
                Can conversational AI shorten a long B2B sales cycle?
              </h2>
              <div className="space-y-4 text-base leading-relaxed text-gray-700">
                <p className="text-left">
                  Long cycles are rarely slow because buyers are deep in thought. They&apos;re slow because somebody has an unanswered question and no idea who to ask. Finance wants a price. IT wants security and integrations. Operations wants to know how painful onboarding will be. A chatbot can field all three at 11pm without anyone booking a call.
                </p>
              </div>

              {/* Sales Cycle Table */}
              <div className="my-8 overflow-hidden rounded-2xl border border-gray-200 shadow-sm">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm text-gray-700 border-collapse min-w-[620px]">
                    <thead>
                      <tr className="bg-thunder-black text-white text-xs uppercase tracking-wider">
                        <th className="p-4 font-bold w-1/4">Cycle stage</th>
                        <th className="p-4 font-bold w-[35%]">What the buyer asks</th>
                        <th className="p-4 font-bold bg-primary-dark w-[40%]">What the chatbot does</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {salesCycleRows.map((row, idx) => (
                        <tr
                          key={row.stage}
                          className={`${
                            idx % 2 === 0 ? "bg-white" : "bg-gray-50/40"
                          } hover:bg-gray-50/80 transition-colors`}
                        >
                          <td className="p-4 font-bold text-thunder-black">{row.stage}</td>
                          <td className="p-4 italic text-gray-700">{row.asks}</td>
                          <td className="p-4 font-medium text-gray-900 bg-primary/5">{row.does}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Expert View Quote Card */}
              <div className="my-8 rounded-2xl bg-gradient-to-br from-gray-900 via-thunder-black to-slate-900 p-8 text-white shadow-xl relative overflow-hidden">
                <FaQuoteLeft className="absolute right-4 bottom-2 h-28 w-28 text-white/5 pointer-events-none" />
                <div className="mb-3 text-xs font-extrabold uppercase tracking-widest text-primary">
                  EXPERT VIEW
                </div>
                <p className="text-lg sm:text-xl font-medium leading-relaxed italic text-gray-100 mb-6 text-left">
                  &ldquo;&hellip;sellers can&apos;t rely on static collateral to carry influence in those moments.&rdquo;
                </p>
                <div className="border-t border-gray-800 pt-4 flex items-center justify-between flex-wrap gap-2">
                  <div>
                    <div className="font-bold text-white text-base">Alyssa Cruz, Gartner</div>
                    <div className="text-xs text-primary">
                      Senior Principal Analyst, Gartner Sales Practice, March 2026
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-4 text-base leading-relaxed text-gray-700">
                <p className="text-left">
                  Notice what the table leaves out. Closing. A chatbot doesn&apos;t sign contracts, and any vendor claiming otherwise is selling the agentic hype I&apos;ll warn you about shortly. What it does is preserve momentum, the one asset a six month cycle can&apos;t afford to lose. For a closer look at where the handoff to humans belongs, see our breakdown of{" "}
                  <Link
                    href="/blog/ai-lead-qualification-vs-manual-lead-scoring"
                    className="font-bold text-primary-dark hover:underline"
                  >
                    AI lead qualification versus manual lead scoring
                  </Link>
                  .
                </p>
              </div>
            </section>

            {/* --- Section 5: What mistakes do B2B businesses make when implementing AI chatbots? --- */}
            <section className="mb-12">
              <h2 className="mb-6 text-2xl sm:text-3xl font-extrabold text-thunder-black tracking-tight text-left">
                What mistakes do B2B businesses make when implementing AI chatbots?
              </h2>

              <div className="space-y-5">
                <div className="rounded-2xl border border-rose-200/80 bg-rose-50/20 p-6 shadow-sm">
                  <h3 className="mb-2 flex items-center gap-2 text-lg sm:text-xl font-bold text-thunder-black text-left">
                    <HiOutlineExclamationTriangle className="h-5 w-5 text-rose-500 shrink-0" />
                    Feeding the bot stale pages
                  </h3>
                  <p className="text-sm sm:text-base leading-relaxed text-gray-700 text-left">
                    A chatbot is only as accurate as the website it learns from. If your pricing page still shows last year&apos;s plans, the bot will repeat them with total confidence. Gartner&apos;s buyer research already flags inconsistent information as a recurring frustration, so don&apos;t add a chatbot to the pile. Audit your pages first. Then launch.
                  </p>
                </div>

                <div className="rounded-2xl border border-rose-200/80 bg-rose-50/20 p-6 shadow-sm">
                  <h3 className="mb-2 flex items-center gap-2 text-lg sm:text-xl font-bold text-thunder-black text-left">
                    <HiOutlineExclamationTriangle className="h-5 w-5 text-rose-500 shrink-0" />
                    Hiding the human
                  </h3>
                  <p className="text-sm sm:text-base leading-relaxed text-gray-700 text-left">
                    Buyers will chat with a bot until a question gets expensive. Then they want a person. Build the escalation path before launch, so your team can step into a live conversation the moment a deal gets serious. Go Converto&apos;s AI and human takeover exists for precisely that moment.
                  </p>
                </div>

                <div className="rounded-2xl border border-rose-200/80 bg-rose-50/20 p-6 shadow-sm">
                  <h3 className="mb-2 flex items-center gap-2 text-lg sm:text-xl font-bold text-thunder-black text-left">
                    <HiOutlineExclamationTriangle className="h-5 w-5 text-rose-500 shrink-0" />
                    Gating answers behind an email
                  </h3>
                  <p className="text-sm sm:text-base leading-relaxed text-gray-700 text-left">
                    If the first thing your chatbot says is &ldquo;enter your email to continue,&rdquo; you&apos;ve rebuilt the contact form with a speech bubble. Answer first. Ask when the buyer has a reason to share.
                  </p>
                </div>

                <div className="rounded-2xl border border-rose-200/80 bg-rose-50/20 p-6 shadow-sm">
                  <h3 className="mb-2 flex items-center gap-2 text-lg sm:text-xl font-bold text-thunder-black text-left">
                    <HiOutlineExclamationTriangle className="h-5 w-5 text-rose-500 shrink-0" />
                    Counting chats instead of meetings
                  </h3>
                  <p className="text-sm sm:text-base leading-relaxed text-gray-700 text-left">
                    Chat volume flatters you. Instead, keep track of Qualified Conversations, Meetings booked and Pipeline created. If a vendor&apos;s dashboard can&apos;t show booked calls, ask why.
                  </p>
                </div>

                <div className="rounded-2xl border border-rose-200/80 bg-rose-50/20 p-6 shadow-sm">
                  <h3 className="mb-2 flex items-center gap-2 text-lg sm:text-xl font-bold text-thunder-black text-left">
                    <HiOutlineExclamationTriangle className="h-5 w-5 text-rose-500 shrink-0" />
                    Buying agentic hype
                  </h3>
                  <p className="text-sm sm:text-base leading-relaxed text-gray-700 text-left">
                    <a
                      href="https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027"
                      target="_blank"
                      rel="nofollow noopener noreferrer"
                      className="font-bold text-primary-dark hover:underline"
                    >
                      Gartner is predicting an onslaught of cancelled projects around Agentic AI
                    </a>
                    . Many vendors are rebranding their basic automation. Look for a tool that does one thing well. For example a tool that captures and qualifies leads from your website. Focus on the number of meetings set.
                  </p>
                </div>
              </div>

              {/* 2 Gartner Agentic AI Callout Boxes */}
              <div className="my-8 grid grid-cols-1 sm:grid-cols-2 gap-5 text-center">
                <div className="rounded-2xl border border-gray-200 bg-gray-50 p-6 shadow-sm">
                  <div className="text-3xl sm:text-4xl font-black text-rose-600 mb-1.5">
                    <AnimatedCounter target={40} suffix="%+" />
                  </div>
                  <div className="text-xs sm:text-sm font-medium text-gray-700 leading-snug mb-2">
                    of agentic AI projects will be canceled by the end of 2027
                  </div>
                  <div className="text-xs font-semibold italic text-gray-400">
                    Gartner, June 2025
                  </div>
                </div>

                <div className="rounded-2xl border border-gray-200 bg-gray-50 p-6 shadow-sm">
                  <div className="text-3xl sm:text-4xl font-black text-thunder-black mb-1.5">
                    About <AnimatedCounter target={130} />
                  </div>
                  <div className="text-xs sm:text-sm font-medium text-gray-700 leading-snug mb-2">
                    of thousands of agentic AI vendors are considered real
                  </div>
                  <div className="text-xs font-semibold italic text-gray-400">
                    Gartner (June 2025)
                  </div>
                </div>
              </div>
            </section>

            {/* --- Section 6: FAQ --- */}
            <section className="mb-12">
              <h2 className="mb-6 text-2xl sm:text-3xl font-extrabold text-thunder-black tracking-tight text-left">
                FAQ
              </h2>

              <div className="space-y-4">
                {faqData.map((faq, idx) => (
                  <div
                    key={idx}
                    className="overflow-hidden rounded-2xl border border-gray-200 bg-white transition-all shadow-sm"
                  >
                    <button
                      onClick={() => toggleFaq(idx)}
                      className="flex w-full items-center justify-between p-5 text-left font-bold text-thunder-black hover:text-primary-dark transition-colors focus:outline-none"
                    >
                      <h3 className="text-base sm:text-lg font-bold pr-4">{faq.q}</h3>
                      <HiChevronDown
                        className={`h-5 w-5 shrink-0 text-primary-dark transition-transform duration-200 ${
                          openFaq === idx ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {openFaq === idx && (
                      <div className="border-t border-gray-100 bg-gray-50/50 p-5 text-sm text-gray-700 leading-relaxed text-left">
                        {faq.a}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </section>

            {/* --- CTABanner component --- */}
            <div className="mb-12">
              <CTABanner />
            </div>

          </BlogPostShell>
        </Container>
      </article>
    </>
  );
}
