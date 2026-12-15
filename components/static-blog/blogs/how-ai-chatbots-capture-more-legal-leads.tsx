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
  HiOutlineScale,
  HiOutlineShieldCheck,
} from "react-icons/hi2";
import CTABanner from "@/components/shared/CTABanner";
import Container from "@/components/shared/Container";
import PageHero from "@/components/shared/PageHero";
import BlogPostShell from "@/components/static-blog/BlogPostShell";

function AnimatedCounter({
  target,
  prefix = "",
  suffix = "",
  duration = 1600,
}: {
  target: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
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
      setCount(Math.floor(ease * target));

      if (progress < 1) {
        frameId = requestAnimationFrame(step);
      } else {
        setCount(target);
      }
    };

    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [isInView, target, duration]);

  return (
    <span ref={ref}>
      {prefix}
      {count}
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
        "https://www.goconverto.com/blog/how-ai-chatbots-capture-more-legal-leads#breadcrumb",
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
          "name": "How AI Chatbots Capture More Legal Leads",
          "item":
            "https://www.goconverto.com/blog/how-ai-chatbots-capture-more-legal-leads",
        },
      ],
    },
    {
      "@type": "BlogPosting",
      "@id":
        "https://www.goconverto.com/blog/how-ai-chatbots-capture-more-legal-leads#blogposting",
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id":
          "https://www.goconverto.com/blog/how-ai-chatbots-capture-more-legal-leads",
      },
      "headline": "How AI Chatbots Capture More Legal Leads",
      "name": "How AI Chatbots Capture More Legal Leads in FL",
      "description":
        "See how AI chatbots capture more legal leads for Florida law firms, from the first question to a booked consultation, with Go Converto's AI chatbot.",
      "url": "https://www.goconverto.com/blog/how-ai-chatbots-capture-more-legal-leads",
      "image": {
        "@type": "ImageObject",
        "url":
          "https://www.goconverto.com/assets/static-blog/goconverto-how-ai-chatbots-capture-more-legal-leads.webp",
        "caption":
          "See how Go Converto AI chatbots engage visitors 24/7 and capture more qualified legal leads for your law firm.",
      },
      "isPartOf": {
        "@type": "Blog",
        "@id": "https://www.goconverto.com/blog#blog",
        "name": "Go Converto Blog",
        "url": "https://www.goconverto.com/blog",
      },
      "about": {
        "@type": "Thing",
        "name": "AI Chatbots for Law Firm Legal Lead Capture in Florida",
      },
      "keywords": [
        "How AI Chatbots Capture More Legal Leads",
        "AI chatbot for law firms",
        "Florida legal lead generation",
        "law firm intake chatbot",
        "Florida Bar Ethics Opinion 24-1",
        "personal injury chatbot",
        "automated legal consultation booking",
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
      "datePublished": "2026-12-15",
      "dateModified": "2026-12-15",
      "inLanguage": "en-US",
    },
    {
      "@type": "FAQPage",
      "@id":
        "https://www.goconverto.com/blog/how-ai-chatbots-capture-more-legal-leads#faq",
      "url": "https://www.goconverto.com/blog/how-ai-chatbots-capture-more-legal-leads",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "How much does an AI chatbot for a law firm cost?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text":
              "Go Converto's Professional plan is $42 a month billed at $499 annually and covers 1,000 visitors a month. Advanced is $83 a month billed at $999 annually with 2,500 visitors, and Enterprise is custom.",
          },
        },
        {
          "@type": "Question",
          "name": "Does the chatbot update when I add a new practice area page?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text":
              "Yes. It learns from your website and refreshes its knowledge whenever your site changes.",
          },
        },
        {
          "@type": "Question",
          "name": "Can I customize how the chatbot looks and greets visitors?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text":
              "Yes. You can edit the welcome message, brand colors and widget from the dashboard, and changes appear right away.",
          },
        },
        {
          "@type": "Question",
          "name": "Should I remove my contact form after adding a chatbot?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text":
              "No. Keep it as a second path, since some visitors still prefer a form.",
          },
        },
      ],
    },
  ],
};

const practiceAreaRows = [
  {
    area: "Personal injury",
    asks: "Date and location of the incident, county, whether medical care has started",
    gets: "A dated summary an attorney can triage in a minute",
  },
  {
    area: "Criminal defense",
    asks: "Arrest date, the charge as the visitor understands it, next court date",
    gets: "A clear flag on anything with a hearing coming up",
  },
  {
    area: "Family law",
    asks: "County, whether children are involved, whether a court order already exists",
    gets: "A fast read on jurisdiction and complexity",
  },
  {
    area: "Estate and probate",
    asks: "County of residence, whether the person has passed, whether a will exists",
    gets: "A quick sort between planning and probate matters",
  },
];

const timeToHireGroups = [
  {
    tool: "E-signatures",
    solo: 23,
    soloHeight: "82.1%",
    small: 24,
    smallHeight: "85.7%",
  },
  {
    tool: "Online schedulers",
    solo: 10,
    soloHeight: "35.7%",
    small: 7,
    smallHeight: "25%",
  },
  {
    tool: "Online intake forms",
    solo: 9,
    soloHeight: "32.1%",
    small: 5,
    smallHeight: "17.9%",
  },
];

const scoreboardRows = [
  {
    measure: "Booked consultations",
    tells: "Whether the chat turns interest into action",
    cadence: "Weekly",
  },
  {
    measure: "Show rate",
    tells: "Whether leads are real and well prepared",
    cadence: "Monthly",
  },
  {
    measure: "Signed retainers",
    tells: "Whether the leads are the right ones",
    cadence: "Monthly",
  },
  {
    measure: "Urgent matters escalated",
    tells: "Whether the bot catches deadlines",
    cadence: "Weekly",
  },
];

export default function HowAiChatbotsCaptureMoreLegalLeads() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const faqData = [
    {
      q: "How much does an AI chatbot for a law firm cost?",
      a: "Go Converto's Professional plan is $42 a month billed at $499 annually and covers 1,000 visitors a month. Advanced is $83 a month billed at $999 annually with 2,500 visitors, and Enterprise is custom.",
    },
    {
      q: "Does the chatbot update when I add a new practice area page?",
      a: "Yes. It learns from your website and refreshes its knowledge whenever your site changes.",
    },
    {
      q: "Can I customize how the chatbot looks and greets visitors?",
      a: "Yes. You can edit the welcome message, brand colors and widget from the dashboard, and changes appear right away.",
    },
    {
      q: "Should I remove my contact form after adding a chatbot?",
      a: "No. Keep it as a second path, since some visitors still prefer a form.",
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
          { label: "How AI Chatbots Capture More Legal Leads" },
        ]}
        title="How AI Chatbots Capture More Legal Leads"
        image="/assets/static-blog/goconverto-how-ai-chatbots-capture-more-legal-leads.webp"
        imageAlt="Go Converto graphic of an AI chatbot robot on a laptop capturing a personal injury lead beside a gavel and scales."
      />

      <article className="bg-white py-10 lg:py-16 text-gray-800 antialiased">
        <Container>
          <BlogPostShell slug="how-ai-chatbots-capture-more-legal-leads">

            {/* --- Meta Header --- */}
            <div className="mb-8 border-b border-gray-100 pb-8">
              <div className="flex flex-wrap items-center gap-3 mb-4">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-primary-dark">
                  <HiOutlineScale className="h-3.5 w-3.5" />
                  Go Converto | Law Firm Lead Capture Guide
                </span>
                <span className="text-xs font-medium text-gray-500">
                  Legal Tech &amp; Compliant AI Intake
                </span>
              </div>

              <h1 className="text-3xl font-extrabold tracking-tight text-thunder-black sm:text-4xl lg:text-5xl leading-tight mb-4 text-left">
                How AI Chatbots Capture More Legal Leads
              </h1>

              <div className="flex flex-wrap items-center justify-between gap-4 text-sm text-gray-600">
                <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-gray-500">
                  <span className="flex items-center gap-1">
                    <HiOutlineCalendar className="h-4 w-4 text-primary" />
                    Published: December 15, 2026
                  </span>
                  <span className="flex items-center gap-1">
                    <HiOutlineClock className="h-4 w-4 text-primary" />
                    Updated: December 15, 2026
                  </span>
                  <span className="rounded-md bg-gray-100 px-2 py-1 text-xs font-medium text-gray-600">
                    9 min read
                  </span>
                </div>
              </div>
            </div>

            {/* --- Main Image Section --- */}
            <div className="mb-10 overflow-hidden rounded-2xl border border-gray-100 bg-gray-50 shadow-md">
              <div className="w-full relative overflow-hidden bg-gray-900">
                <Image
                  src="/assets/static-blog/goconverto-how-ai-chatbots-capture-more-legal-leads.webp"
                  alt="Go Converto graphic of an AI chatbot robot on a laptop capturing a personal injury lead beside a gavel and scales."
                  title="How AI Chatbots Capture More Legal Leads | Go Converto"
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
                  Caption: See how Go Converto AI chatbots engage visitors 24/7 and capture more qualified legal leads for your law firm.
                </p>
                <p className="mt-1 text-xs text-gray-500 text-center">
                  Description: Discover how AI chatbots capture more legal leads for law firms with Go Converto. Automate 24/7 client intake, answer personal injury inquiries instantly, and connect prospective clients directly with your legal team to boost conversions.
                </p>
              </div>
            </div>

            {/* --- Lead Paragraph --- */}
            <div className="mb-8 rounded-xl bg-blue-50/60 p-6 border-l-4 border-primary">
              <p className="text-base sm:text-lg leading-relaxed font-medium text-gray-800 text-justify">
                AI chatbots capture more legal leads by answering a visitor&apos;s first question on the page, qualifying the matter through conversation, and booking the consultation before interest cools. The gain comes from engaging people who would never fill out a form, not from replacing your intake team.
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
                  "Legal leads leak between the first click and the first conversation, long before anyone picks up a phone.",
                  "Visitors hesitate over three questions, whether they have a case, what it costs and what happens next, and a chatbot can address all three on the page.",
                  "Qualifying inside the chat protects attorney time as much as it adds consultations.",
                  "Florida's two-year negligence deadline and Florida Bar Ethics Opinion 24-1 shape how a compliant legal chatbot should be built.",
                ].map((point, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <HiOutlineCheckCircle className="mt-1 h-5 w-5 shrink-0 text-primary" />
                    <span className="text-sm font-medium leading-relaxed text-gray-700 text-justify">
                      {point}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* --- Intro Paragraph --- */}
            <section className="mb-10">
              <p className="text-base leading-relaxed text-gray-700 text-justify">
                <span className="float-left mr-3 text-5xl font-extrabold leading-none text-primary">
                  S
                </span>
                o, yeah, most posts on this topic will tell you a chatbot is fast and then call it a day. Fast is true. Fast is also the least interesting thing about it. If you run a firm in Tampa Bay, Orlando or Miami, you already know the phone rings at the wrong hours and the contact form sits quiet from Friday evening until Monday morning. What you may not have mapped is where your legal leads really go.
              </p>
            </section>

            {/* --- Section 1: Where Do Legal Leads Actually Disappear? --- */}
            <section className="mb-12">
              <h2 className="mb-4 text-2xl sm:text-3xl font-extrabold text-thunder-black tracking-tight text-left">
                Where Do Legal Leads Actually Disappear?
              </h2>
              <div className="space-y-4 text-base leading-relaxed text-gray-700">
                <p className="text-justify">
                  Start with the obvious leak, the phone. Clio&apos;s secret shopper study found that only 40% of law firms answered a call, down from 56% in 2019, as reported in{" "}
                  <a
                    href="https://americanbar.org/groups/law_practice/resources/law-practice-magazine/2025/march-april-2025/laws-new-first-impression-transforming-client-intake"
                    target="_blank"
                    rel="nofollow noopener noreferrer"
                    className="font-bold text-primary-dark hover:underline"
                  >
                    the American Bar Association&apos;s Law Practice magazine
                  </a>
                  . We covered the speed side of that story in our post on{" "}
                  <Link
                    href="/blog/why-every-law-firm-website-needs-an-ai-chatbot"
                    className="font-bold text-primary-dark hover:underline"
                  >
                    why every law firm website needs an AI chatbot
                  </Link>
                  , so we will not rerun it here. The leaks worth your attention sit upstream, on the website itself, and there are four of them.
                </p>
              </div>

              <ul className="my-5 space-y-3">
                <li className="flex items-start gap-2.5 text-base text-gray-700">
                  <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-primary" />
                  <span className="text-justify">
                    <strong className="text-thunder-black">The unasked question.</strong> A visitor reads your practice page, wonders whether they even have a case, and leaves because asking means a form or a phone call.
                  </span>
                </li>
                <li className="flex items-start gap-2.5 text-base text-gray-700">
                  <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-primary" />
                  <span className="text-justify">
                    <strong className="text-thunder-black">The wrong-fit lead.</strong> Someone from the wrong county or the wrong practice area slips through, and your intake team spends real time finding that out.
                  </span>
                </li>
                <li className="flex items-start gap-2.5 text-base text-gray-700">
                  <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-primary" />
                  <span className="text-justify">
                    <strong className="text-thunder-black">The urgent matter treated as routine.</strong> A deadline-sensitive inquiry waits in the same queue as a general question.
                  </span>
                </li>
                <li className="flex items-start gap-2.5 text-base text-gray-700">
                  <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-primary" />
                  <span className="text-justify">
                    <strong className="text-thunder-black">The gap between interest and a booked slot.</strong> The visitor is willing, but your calendar sits behind two emails and a voicemail.
                  </span>
                </li>
              </ul>

              <p className="text-base leading-relaxed text-gray-700 text-justify">
                Leak one has changed shape.{" "}
                <a
                  href="https://www.clio.com/ltr/"
                  target="_blank"
                  rel="nofollow noopener noreferrer"
                  className="font-bold text-primary-dark hover:underline"
                >
                  Clio&apos;s 2026 Legal Trends Report
                </a>{" "}
                found that 24% of U.S. adults have already used AI to answer a legal question, and 46% of consumers would consult AI before contacting a lawyer. Your next client may arrive already briefed by a machine, which makes a static form feel like a step backward.
              </p>

              {/* 3 Stat Benchmark Cards */}
              <div className="my-8 rounded-2xl border border-gray-200 bg-gray-50 p-6 shadow-sm">
                <div className="mb-4 text-xs font-bold tracking-widest text-primary-dark uppercase flex items-center gap-1.5">
                  <HiOutlineChartBar className="h-4 w-4" />
                  LEGAL CLIENT INTAKE BENCHMARKS
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
                  <div className="rounded-xl bg-white p-5 shadow-sm border border-gray-100">
                    <div className="text-3xl font-black text-primary-dark my-1">
                      <AnimatedCounter target={40} suffix="%" />
                    </div>
                    <p className="text-xs sm:text-sm text-gray-600 leading-snug">
                      of firms answered the phone in Clio&apos;s secret shopper study, down from 56% in 2019
                    </p>
                  </div>
                  <div className="rounded-xl bg-white p-5 shadow-sm border border-gray-100">
                    <div className="text-3xl font-black text-primary-dark my-1">
                      <AnimatedCounter target={24} suffix="%" />
                    </div>
                    <p className="text-xs sm:text-sm text-gray-600 leading-snug">
                      of U.S. adults have already used AI to answer a legal question
                    </p>
                  </div>
                  <div className="rounded-xl bg-white p-5 shadow-sm border border-gray-100">
                    <div className="text-3xl font-black text-primary-dark my-1">
                      <AnimatedCounter target={46} suffix="%" />
                    </div>
                    <p className="text-xs sm:text-sm text-gray-600 leading-snug">
                      of consumers would consult AI before contacting a lawyer
                    </p>
                  </div>
                </div>
                <p className="mt-4 text-xs text-gray-500 italic text-justify">
                  Sources are Clio&apos;s 2026 Legal Trends Report and the ABA&apos;s Law Practice magazine reporting on Clio&apos;s 2024 study.
                </p>
              </div>
            </section>

            {/* --- Section 2: What Do Visitors Need Answered Before They Will Talk to You? --- */}
            <section className="mb-12">
              <h2 className="mb-4 text-2xl sm:text-3xl font-extrabold text-thunder-black tracking-tight text-left">
                What Do Visitors Need Answered Before They Will Talk to You?
              </h2>
              <div className="space-y-4 text-base leading-relaxed text-gray-700">
                <p className="text-justify">
                  Back to the unasked question, because it carries the most weight. Hesitation tends to cluster around 3 things.
                </p>

                <ol className="my-4 space-y-2.5 pl-1">
                  {[
                    "Do I have a case?",
                    "What is this going to cost me? and",
                    "What happens after I reach out?",
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary-dark mt-0.5">
                        {idx + 1}
                      </span>
                      <span className="text-base font-semibold text-thunder-black text-justify">
                        {item}
                      </span>
                    </li>
                  ))}
                </ol>

                <p className="text-justify">
                  Nobody enjoys phoning a stranger with those, and a form asks them to commit before it offers a single answer. Respectfully, &ldquo;we will respond within one business day&rdquo; is not an answer to any of them.
                </p>
                <p className="text-justify">
                  A chatbot answers from your own practice pages, fee explanations and FAQs, then asks for details once the visitor has already gotten something worth trading for. Go Converto reads those pages on its own, so the answers sound like your firm and not like a template. It also never tells anyone they have a case. What it can do is explain what makes a case and what your team needs to evaluate one, which is exactly where qualification starts.
                </p>
                <p className="text-justify">
                  The numbers lean the same direction. Our own comparison of{" "}
                  <Link
                    href="/blog/ai-chatbot-vs-contact-forms-for-lead-generation-in-florida"
                    className="font-bold text-primary-dark hover:underline"
                  >
                    chatbots and contact forms for lead generation in Florida
                  </Link>{" "}
                  puts chatbot conversion at 3 to 12% of traffic and form conversion at 1 to 3%. The gap makes sense once you look at what each one asks of a first-time visitor.
                </p>
              </div>

              {/* Chart 1: CONVERSION RANGE BY CAPTURE METHOD */}
              <div
                className="my-8 rounded-2xl border border-gray-200 bg-white p-5 sm:p-8 shadow-md"
                role="img"
                aria-label="Range chart showing contact forms converting 1 to 3 percent of traffic and AI chatbots converting 3 to 12 percent."
              >
                <div className="mb-1 text-xs font-bold tracking-widest text-primary-dark uppercase flex items-center gap-1.5">
                  <HiOutlineChartBar className="h-4 w-4" />
                  CONVERSION RANGE BY CAPTURE METHOD
                </div>
                <p className="mb-6 text-xs text-gray-500 text-left">
                  Share of website traffic converted into leads (0% to 15% scale)
                </p>

                <div className="space-y-6">
                  {/* Contact forms: 1% to 3% on 0..15 scale => left 6.67%, width 13.33% */}
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs sm:text-sm font-bold text-thunder-black">
                      <span>Contact forms</span>
                      <span className="text-slate-700 font-extrabold">1% to 3%</span>
                    </div>
                    <div className="relative h-9 w-full rounded-xl bg-gray-50 border border-gray-200">
                      <motion.div
                        initial={{ scaleX: 0 }}
                        whileInView={{ scaleX: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.85, ease: "easeOut" }}
                        style={{ left: "6.67%", width: "13.33%", originX: 0 }}
                        className="absolute top-1.5 bottom-1.5 rounded bg-slate-400/90"
                      />
                      <span
                        className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 h-3.5 w-3.5 rounded-full bg-thunder-black border-2 border-white shadow-sm"
                        style={{ left: "6.67%" }}
                      />
                      <span
                        className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 h-3.5 w-3.5 rounded-full bg-thunder-black border-2 border-white shadow-sm"
                        style={{ left: "20%" }}
                      />
                    </div>
                  </div>

                  {/* AI chatbots: 3% to 12% on 0..15 scale => left 20%, width 60% */}
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs sm:text-sm font-bold text-thunder-black">
                      <span>AI chatbots</span>
                      <span className="text-primary-dark font-extrabold">3% to 12%</span>
                    </div>
                    <div className="relative h-9 w-full rounded-xl bg-gray-50 border border-gray-200">
                      <motion.div
                        initial={{ scaleX: 0 }}
                        whileInView={{ scaleX: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.0, delay: 0.1, ease: "easeOut" }}
                        style={{ left: "20%", width: "60%", originX: 0 }}
                        className="absolute top-1.5 bottom-1.5 rounded bg-gradient-to-r from-primary-dark to-primary shadow-sm"
                      />
                      <span
                        className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 h-3.5 w-3.5 rounded-full bg-thunder-black border-2 border-white shadow-sm"
                        style={{ left: "20%" }}
                      />
                      <span
                        className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 h-3.5 w-3.5 rounded-full bg-thunder-black border-2 border-white shadow-sm"
                        style={{ left: "80%" }}
                      />
                    </div>
                  </div>
                </div>

                {/* X-Axis */}
                <div className="mt-4 flex justify-between border-t border-gray-200 pt-2 text-[11px] sm:text-xs font-medium text-gray-500">
                  <span>0%</span>
                  <span>3%</span>
                  <span>6%</span>
                  <span>9%</span>
                  <span>12%</span>
                  <span>15%</span>
                </div>

                <p className="mt-3 text-xs text-gray-500 italic text-justify">
                  Share of website traffic converted into leads. Ranges come from Go Converto&apos;s published Florida comparison and shift with traffic source and offer.
                </p>
              </div>
            </section>

            {/* --- Section 3: How Does a Chatbot Qualify a Legal Lead Without Interrogating Anyone? --- */}
            <section className="mb-12">
              <h2 className="mb-4 text-2xl sm:text-3xl font-extrabold text-thunder-black tracking-tight text-left">
                How Does a Chatbot Qualify a Legal Lead Without Interrogating Anyone?
              </h2>
              <div className="space-y-4 text-base leading-relaxed text-gray-700">
                <p className="text-justify">
                  Once a visitor engages, the second leak opens, the wrong-fit lead, and this is where a chatbot really earns its keep. A form throws a long run of fields at someone in one go. A conversation asks one thing, listens, and lets the answer pick the next question. Same information, far less friction. Intent also shows up in how people write, which we unpack in our guide to{" "}
                  <Link
                    href="/blog/how-ai-identifies-high-intent-leads-automatically"
                    className="font-bold text-primary-dark hover:underline"
                  >
                    how AI identifies high-intent leads automatically
                  </Link>
                  .
                </p>
                <p className="text-justify">
                  The questions shift by practice area. The table shows a fair sample for firms serving Hillsborough, Pinellas and Pasco counties and well beyond.
                </p>
              </div>

              {/* Practice Area Qualification Table */}
              <div className="my-8 overflow-x-auto rounded-2xl border border-gray-200 shadow-sm">
                <table className="w-full text-left text-sm text-gray-700 border-collapse min-w-[620px]">
                  <thead>
                    <tr className="bg-thunder-black text-white text-xs uppercase tracking-wider">
                      <th className="p-4 font-bold w-1/5">Practice area</th>
                      <th className="p-4 font-bold bg-gray-800 w-[44%]">
                        What the chatbot asks
                      </th>
                      <th className="p-4 font-bold bg-primary-dark w-[36%]">
                        What your team gets
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {practiceAreaRows.map((row, idx) => (
                      <tr
                        key={row.area}
                        className={`${
                          idx % 2 === 0 ? "bg-white" : "bg-gray-50/50"
                        } hover:bg-gray-50`}
                      >
                        <td className="p-4 font-semibold text-gray-900">{row.area}</td>
                        <td className="p-4 text-gray-700">{row.asks}</td>
                        <td className="p-4 font-medium text-gray-900 bg-primary/5">
                          {row.gets}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <p className="text-base leading-relaxed text-gray-700 text-justify">
                <Link
                  href="/industries/law-firm"
                  className="font-bold text-primary-dark hover:underline"
                >
                  Go Converto&apos;s law firm chatbot
                </Link>{" "}
                also screens out inquiries beyond your jurisdiction or practice areas, so a visitor from three states away gets an honest answer on the spot and your paralegal never burns a morning learning it. Qualification, as we see it, is less about fewer leads and more about sending your attorneys the right ones. That sets up the next section, because some of those right leads cannot wait.
              </p>
            </section>

            {/* --- Section 4: Florida's 2-Year Clock Changes the Way You Triage --- */}
            <section className="mb-12">
              <h2 className="mb-4 text-2xl sm:text-3xl font-extrabold text-thunder-black tracking-tight text-left">
                Florida&apos;s 2-Year Clock Changes the Way You Triage
              </h2>
              <div className="space-y-4 text-base leading-relaxed text-gray-700 mb-8">
                <p className="text-justify">
                  Leak three is the one that keeps Florida attorneys up at night. House Bill 837, signed in March 2023, cut the statute of limitations for general negligence cases from four years to two, and{" "}
                  <a
                    href="https://www.flsenate.gov/Committees/BillSummaries/2023/html/837"
                    target="_blank"
                    rel="nofollow noopener noreferrer"
                    className="font-bold text-primary-dark hover:underline"
                  >
                    the Florida Senate&apos;s own bill summary
                  </a>{" "}
                  spells it out. The shorter clock applies to causes of action accruing after March 24, 2023, so every new negligence claim in Florida now runs on it. Down here, a crash on I-275 does not check your office hours, and a visitor who types that the collision happened nineteen months ago is not a routine lead. That is an emergency in a polite chat window.
                </p>
                <p className="text-justify">
                  A well-built chatbot catches it. It reads the date, flags the matter and routes it to a human the same night instead of letting it age behind general questions. Your attorneys know the exceptions, and the bot does not need to. Think of it as a smoke detector and not a firefighter. Which raises a fair question about what the bot is allowed to say while it does all this.
                </p>
              </div>

              {/* CTA Box 1 */}
              <div className="mb-12 rounded-2xl bg-gradient-to-r from-primary-dark via-primary to-blue-600 p-6 sm:p-8 text-white shadow-xl text-center sm:text-left flex flex-col sm:flex-row items-center justify-between gap-6">
                <div className="space-y-1.5">
                  <h3 className="text-xl sm:text-2xl font-bold text-white">
                    See what your own site teaches the chatbot
                  </h3>
                  <p className="text-sm text-blue-50 max-w-lg">
                    Paste your URL and Go Converto builds its answers from your practice area pages in minutes.
                  </p>
                </div>
                <Link
                  href="/start-free-trial"
                  className="shrink-0 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-extrabold text-primary-dark shadow-md transition-all hover:bg-gray-100 hover:scale-105"
                >
                  Start Your Free Trial
                  <HiArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </section>

            {/* --- Section 5: What Do Florida Bar Rules Mean for the Way a Chatbot Talks? --- */}
            <section className="mb-12">
              <h2 className="mb-4 text-2xl sm:text-3xl font-extrabold text-thunder-black tracking-tight text-left">
                What Do Florida Bar Rules Mean for the Way a Chatbot Talks?
              </h2>
              <div className="space-y-4 text-base leading-relaxed text-gray-700">
                <p className="text-justify">
                  That brings us to the guardrails, because speed means nothing if the bot lands your firm in a grievance.{" "}
                  <a
                    href="https://www.floridabar.org/etopinions/opinion-24-1/"
                    target="_blank"
                    rel="nofollow noopener noreferrer"
                    className="font-bold text-primary-dark hover:underline"
                  >
                    The Florida Bar&apos;s Ethics Opinion 24-1
                  </a>{" "}
                  puts chatbot intake squarely on the lawyer. You answer for anything misleading the bot says and for any tone that reads as intrusive or coercive. The same opinion points to the duties owed to prospective clients under Rule 4-1.18, which is why a good intake bot keeps its questions factual and stays out of advice.
                </p>
              </div>

              {/* Quote Callout Box: Florida Bar Ethics Opinion 24-1 */}
              <div className="my-6 rounded-2xl bg-gradient-to-r from-gray-900 to-thunder-black p-6 text-white shadow-lg border-l-4 border-primary">
                <p className="text-lg font-semibold italic leading-relaxed text-blue-50 text-justify">
                  &ldquo;A lawyer must inform prospective clients that they are communicating with an AI program&rdquo;
                </p>
                <p className="mt-3 text-xs sm:text-sm text-primary font-semibold">
                  The Florida Bar &mdash; Ethics Opinion 24-1, January 2024
                </p>
              </div>

              <div className="space-y-4 text-base leading-relaxed text-gray-700">
                <p className="text-justify">
                  ABA Formal Opinion 512 adds the other half. As the ABA&apos;s Law Practice magazine explains it, a chatbot can check whether a matter fits your practice area, but it cannot spot a conflict of interest or weigh credibility. So a human attorney reviews every summary, including the urgent ones we flagged a moment ago, before anyone hears that the firm will take the case. Here is the build checklist we would hand any Florida firm.
                </p>
              </div>

              {/* Build Checklist Card */}
              <div className="my-6 rounded-2xl border border-blue-100 bg-blue-50/40 p-6 shadow-sm">
                <div className="mb-4 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-primary-dark">
                  <HiOutlineShieldCheck className="h-4 w-4" />
                  FLORIDA BAR COMPLIANCE CHECKLIST
                </div>
                <ul className="space-y-3">
                  {[
                    "The bot says it is an AI program in its very first message.",
                    "It sticks to factual questions and never offers legal advice.",
                    "A person can take over the conversation at any point, and Go Converto includes AI and human takeover on every plan.",
                    "You know where conversation data lives and how to delete it.",
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <HiOutlineCheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-primary-dark" />
                      <span className="text-sm sm:text-base text-gray-700 leading-relaxed text-justify">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <p className="text-base leading-relaxed text-gray-700 text-justify">
                Vendors that skip that first line are handing you a grievance with a ribbon on it.
              </p>
            </section>

            {/* --- Section 6: What Happens After the Chatbot Says Yes? --- */}
            <section className="mb-12">
              <h2 className="mb-4 text-2xl sm:text-3xl font-extrabold text-thunder-black tracking-tight text-left">
                What Happens After the Chatbot Says Yes?
              </h2>
              <div className="space-y-4 text-base leading-relaxed text-gray-700">
                <p className="text-justify">
                  Leak four, the gap between interest and a booked slot, is the quiet one. By this point the lead is qualified, flagged and properly disclosed, and finally ready to talk. Then the bot says someone will be in touch. Congratulations, you have rebuilt the contact form. The better move is booking the consultation right inside the chat. Go Converto connects to Google Calendar and Microsoft Outlook, includes Calendly scheduling, and hands your attorney the case summary and contact details before the call. Your team can watch new leads roll in from the mobile app between hearings.
                </p>
                <p className="text-justify">
                  The data backs shortening that gap.{" "}
                  <a
                    href="https://www.clio.com/blog/solo-small-law-firms-highlights-2025-legal-trends-2025"
                    target="_blank"
                    rel="nofollow noopener noreferrer"
                    className="font-bold text-primary-dark hover:underline"
                  >
                    Clio&apos;s 2025 research on solo and small firms
                  </a>{" "}
                  found shorter time to hire at firms using online schedulers, with e-signatures producing the largest gain and online intake forms the smallest.
                </p>
              </div>

              {/* Chart 2: SHORTER TIME TO HIRE BY INTAKE TOOL */}
              <div
                className="my-8 rounded-2xl border border-gray-200 bg-white p-5 sm:p-8 shadow-md"
                role="img"
                aria-label="Vertical bar chart showing time to hire shortened 23 and 24 percent with e-signatures, 10 and 7 percent with online schedulers, and 9 and 5 percent with online intake forms for solo and small firms."
              >
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">
                  <div>
                    <div className="mb-1 text-xs font-bold tracking-widest text-primary-dark uppercase flex items-center gap-1.5">
                      <HiOutlineChartBar className="h-4 w-4" />
                      SHORTER TIME TO HIRE BY INTAKE TOOL
                    </div>
                    <p className="text-xs text-gray-500 text-left">
                      Percentage reduction in time to hire (0% to 28% scale)
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-gray-700">
                    <span className="inline-flex items-center gap-1.5">
                      <span className="h-3 w-5 rounded-sm bg-thunder-black inline-block" />
                      Solo firms
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <span className="h-3 w-5 rounded-sm bg-primary-dark inline-block" />
                      Small firms
                    </span>
                  </div>
                </div>

                <div className="relative h-56 sm:h-64 grid grid-cols-3 items-end gap-4 sm:gap-10 border-b border-gray-300 px-2 sm:px-6 pt-8">
                  <div className="absolute inset-x-0 bottom-[75%] border-t border-dashed border-gray-200 pointer-events-none" />
                  <div className="absolute inset-x-0 bottom-[50%] border-t border-dashed border-gray-200 pointer-events-none" />
                  <div className="absolute inset-x-0 bottom-[25%] border-t border-dashed border-gray-200 pointer-events-none" />

                  {timeToHireGroups.map((group, idx) => (
                    <div
                      key={group.tool}
                      className="flex items-end justify-center gap-2 sm:gap-3 h-full"
                    >
                      {/* Solo firms bar */}
                      <div className="flex flex-col items-center h-full justify-end w-10 sm:w-14">
                        <span className="mb-1.5 text-xs sm:text-sm font-black text-thunder-black">
                          <AnimatedCounter target={group.solo} suffix="%" />
                        </span>
                        <motion.div
                          initial={{ height: "0%" }}
                          whileInView={{ height: group.soloHeight }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.85 + idx * 0.1, ease: "easeOut" }}
                          className="w-full rounded-t-lg bg-thunder-black shadow-sm"
                        />
                      </div>

                      {/* Small firms bar */}
                      <div className="flex flex-col items-center h-full justify-end w-10 sm:w-14">
                        <span className="mb-1.5 text-xs sm:text-sm font-black text-primary-dark">
                          <AnimatedCounter target={group.small} suffix="%" />
                        </span>
                        <motion.div
                          initial={{ height: "0%" }}
                          whileInView={{ height: group.smallHeight }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.95 + idx * 0.1, ease: "easeOut" }}
                          className="w-full rounded-t-lg bg-gradient-to-t from-primary-dark to-primary shadow-sm"
                        />
                      </div>
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-3 gap-4 sm:gap-10 mt-3 text-center px-2 sm:px-6">
                  {timeToHireGroups.map((group) => (
                    <div
                      key={group.tool}
                      className="text-[11px] sm:text-xs font-semibold text-gray-700 leading-snug"
                    >
                      {group.tool}
                    </div>
                  ))}
                </div>

                <p className="mt-5 text-xs text-gray-500 italic text-justify">
                  Percent shortening of time to hire among solo and small firms using each tool. Source is Clio&apos;s 2025 Legal Trends for Solo and Small Law Firms.
                </p>
              </div>

              <p className="text-base leading-relaxed text-gray-700 text-justify">
                A scheduler is not a chatbot, of course. But a chatbot that schedules does the same job at the exact moment the visitor is most willing, and that timing is the whole game. Which brings us to the scoreboard.
              </p>
            </section>

            {/* --- Section 7: How Do You Know It Is Actually Working? --- */}
            <section className="mb-12">
              <h2 className="mb-4 text-2xl sm:text-3xl font-extrabold text-thunder-black tracking-tight text-left">
                How Do You Know It Is Actually Working?
              </h2>
              <p className="text-base leading-relaxed text-gray-700 text-justify">
                Here is the thing about chats. They are cheap. Judge your chatbot by the consultations it books, the ones that show up and the retainers that get signed. Our surveys show that the firms getting the most from a chatbot treat every transcript as intake data. They read a sample each week and tighten the questions the bot asks, the same way they would coach a new intake hire.
              </p>

              {/* Quote Callout Box: Salman H Saikote */}
              <div className="my-8 rounded-2xl bg-gradient-to-r from-gray-900 to-thunder-black p-6 sm:p-7 text-white shadow-lg border-l-4 border-primary">
                <p className="text-base sm:text-lg font-semibold italic leading-relaxed text-blue-50 text-justify">
                  &ldquo;A chatbot should never be the smartest person on your intake team. It should be the most patient one, asking the next useful question at 2 a.m. and handing your attorney a clean summary at 8.&rdquo;
                </p>
                <p className="mt-3 text-xs sm:text-sm text-primary font-semibold">
                  Salman H Saikote &mdash; Managing Partner, Bayshore Communication, the team behind Go Converto
                </p>
              </div>

              {/* Scoreboard Table */}
              <div className="my-8 overflow-x-auto rounded-2xl border border-gray-200 shadow-sm">
                <table className="w-full text-left text-sm text-gray-700 border-collapse min-w-[560px]">
                  <thead>
                    <tr className="bg-thunder-black text-white text-xs uppercase tracking-wider">
                      <th className="p-4 font-bold w-[28%]">Measure</th>
                      <th className="p-4 font-bold bg-gray-800 w-[52%]">
                        What it tells you
                      </th>
                      <th className="p-4 font-bold bg-primary-dark w-[20%]">
                        How often to check
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {scoreboardRows.map((row, idx) => (
                      <tr
                        key={row.measure}
                        className={`${
                          idx % 2 === 0 ? "bg-white" : "bg-gray-50/50"
                        } hover:bg-gray-50`}
                      >
                        <td className="p-4 font-semibold text-gray-900">
                          {row.measure}
                        </td>
                        <td className="p-4 text-gray-700">{row.tells}</td>
                        <td className="p-4 font-bold text-primary-dark">
                          {row.cadence}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <p className="text-base leading-relaxed text-gray-700 text-justify">
                Notice what is missing from that list, a raw lead count. A bot tuned for volume fills a calendar with consultations nobody wants. A bot tuned for fit fills it with signed cases, and that is the version we build.
              </p>
            </section>

            {/* --- Section 8: What Should a Florida Firm Do Next? --- */}
            <section className="mb-12">
              <h2 className="mb-4 text-2xl sm:text-3xl font-extrabold text-thunder-black tracking-tight text-left">
                What Should a Florida Firm Do Next?
              </h2>
              <div className="space-y-4 text-base leading-relaxed text-gray-700">
                <p className="text-justify">
                  Walk the four leaks one more time. The unasked question, the wrong-fit lead, the urgent matter and the missing calendar slot all live on your website, and a well-built AI chatbot for law firms plugs each one without touching your attorneys&apos; judgment. That is how AI chatbots capture more legal leads in practice. They do not shout louder. They meet the visitor mid-thought, qualify them in conversation, flag the clock and book the consult.
                </p>
                <p className="text-justify">
                  Go Converto does that from your own practice pages. Run it on your site and watch real Tampa, Orlando or Miami visitors use it before you spend a dollar. If you would rather talk it through first, our{" "}
                  <Link
                    href="/contact"
                    className="font-bold text-primary-dark hover:underline"
                  >
                    contact page
                  </Link>{" "}
                  reaches a real person, and we reply within one business day.
                </p>
              </div>

              {/* 3 Quick-Facts Cards */}
              <div className="my-8 grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
                <div className="rounded-2xl border border-gray-200 bg-gray-50 p-5 shadow-sm">
                  <div className="text-3xl font-black text-primary-dark mb-1">
                    10 min
                  </div>
                  <p className="text-xs sm:text-sm text-gray-600 leading-snug">
                    or less from a pasted URL to a live chatbot
                  </p>
                </div>
                <div className="rounded-2xl border border-gray-200 bg-gray-50 p-5 shadow-sm">
                  <div className="text-3xl font-black text-primary-dark mb-1">
                    14 days
                  </div>
                  <p className="text-xs sm:text-sm text-gray-600 leading-snug">
                    of free trial on every plan
                  </p>
                </div>
                <div className="rounded-2xl border border-gray-200 bg-gray-50 p-5 shadow-sm">
                  <div className="text-3xl font-black text-primary-dark mb-1">
                    $42
                  </div>
                  <p className="text-xs sm:text-sm text-gray-600 leading-snug">
                    per month on the Professional plan, billed $499 annually
                  </p>
                </div>
              </div>

              {/* CTA Box 2 */}
              <div className="mb-12 rounded-2xl bg-thunder-black p-8 text-white shadow-xl text-center space-y-5">
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
                  Give every visitor a reason to stay and talk
                </h2>
                <p className="text-sm sm:text-base text-gray-300 max-w-lg mx-auto">
                  Start the trial, let Go Converto learn your practice areas, and see how many consultations it books.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-4">
                  <Link
                    href="/start-free-trial"
                    className="inline-flex items-center gap-2 rounded-xl bg-primary px-7 py-3.5 text-sm font-extrabold text-thunder-black shadow-lg transition-all hover:bg-primary-dark hover:text-white hover:scale-105"
                  >
                    Start Your Free Trial
                    <HiArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-7 py-3.5 text-sm font-extrabold text-white shadow-md transition-all hover:bg-white/20"
                  >
                    Talk to Our Team
                  </Link>
                </div>
              </div>
            </section>

            {/* --- Frequently Asked Questions Section --- */}
            <section className="mb-12">
              <h2 className="mb-6 text-2xl sm:text-3xl font-extrabold text-thunder-black tracking-tight text-center">
                Frequently Asked Questions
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
                      <div className="border-t border-gray-100 bg-gray-50/50 p-5 text-sm text-gray-700 leading-relaxed text-justify">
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
