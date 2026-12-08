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
        "https://www.goconverto.com/blog/how-ai-shortens-the-sales-cycle-through-better-lead-qualification#breadcrumb",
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
          "name": "How AI Shortens the Sales Cycle Through Better Lead Qualification",
          "item":
            "https://www.goconverto.com/blog/how-ai-shortens-the-sales-cycle-through-better-lead-qualification",
        },
      ],
    },
    {
      "@type": "BlogPosting",
      "@id":
        "https://www.goconverto.com/blog/how-ai-shortens-the-sales-cycle-through-better-lead-qualification#blogposting",
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id":
          "https://www.goconverto.com/blog/how-ai-shortens-the-sales-cycle-through-better-lead-qualification",
      },
      "headline": "How AI Shortens the Sales Cycle Through Better Lead Qualification",
      "name": "How AI Shortens the Sales Cycle for Florida Firms",
      "description":
        "AI qualifies law firm leads on the spot by checking incident dates, venue, and urgency before booking. Slow intake kills viable Florida negligence claims.",
      "url": "https://www.goconverto.com/blog/how-ai-shortens-the-sales-cycle-through-better-lead-qualification",
      "image": {
        "@type": "ImageObject",
        "url":
          "https://www.goconverto.com/assets/static-blog/how-ai-shortens-sales-cycle-through-better-lead-qualification.webp",
        "caption":
          "Accelerate deal velocity and shorten your sales cycle with automated AI lead qualification.",
      },
      "isPartOf": {
        "@type": "Blog",
        "@id": "https://www.goconverto.com/blog#blog",
        "name": "Go Converto Blog",
        "url": "https://www.goconverto.com/blog",
      },
      "about": {
        "@type": "Thing",
        "name": "AI Lead Qualification and Legal Sales Cycle Acceleration",
      },
      "keywords": [
        "How AI Shortens the Sales Cycle Through Better Lead Qualification",
        "AI lead qualification",
        "Florida law firm intake chatbot",
        "shorten sales cycle with AI",
        "legal lead qualification",
        "Florida HB 837 filing window",
        "automated consultation booking",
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
      "datePublished": "2026-12-08",
      "dateModified": "2026-12-08",
      "inLanguage": "en-US",
    },
    {
      "@type": "FAQPage",
      "@id":
        "https://www.goconverto.com/blog/how-ai-shortens-the-sales-cycle-through-better-lead-qualification#faq",
      "url": "https://www.goconverto.com/blog/how-ai-shortens-the-sales-cycle-through-better-lead-qualification",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Can a staff member step in during a chatbot conversation?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text":
              "Yes. Every plan includes AI and human takeover, so an intake coordinator can join a live conversation when a prospect needs a person.",
          },
        },
        {
          "@type": "Question",
          "name": "Which calendars can the chatbot book into?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text":
              "Go Converto books consultations into Google Calendar or Microsoft Outlook, and the Professional plan also includes automated Calendly scheduling.",
          },
        },
        {
          "@type": "Question",
          "name": "How long does setup take?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text":
              "Training takes about 5 minutes once the website URL is entered, and no developer is required.",
          },
        },
        {
          "@type": "Question",
          "name": "What does Go Converto cost for a small Florida firm?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text":
              "Professional runs $42 a month billed at $499 annually and covers 1,000 visitors a month. Advanced runs $83 a month billed at $999 annually and covers 2,500 visitors. Every plan starts with a 14 day free trial.",
          },
        },
      ],
    },
  ],
};

const intakeQuestionsRows = [
  {
    question: "When did this happen?",
    settles: "Whether the claim still sits inside Florida’s filing window",
    gap: "Viability",
  },
  {
    question: "Where did it happen?",
    settles:
      "County and jurisdiction fit, such as Hillsborough versus Pinellas or a crash across the state line",
    gap: "Viability",
  },
  {
    question: "What kind of matter is this?",
    settles:
      "Practice area match, with the core facts captured once instead of in installments",
    gap: "Intake",
  },
  {
    question: "How urgent is this for you?",
    settles: "Which prospects move to the front of the consultation queue",
    gap: "Booking",
  },
  {
    question: "Which day works for a consultation?",
    settles: "A confirmed slot on the firm’s calendar before the chat ends",
    gap: "Booking",
  },
];

const filingWindowBars = [
  {
    label: "Negligence (accrued before Mar 24, 2023)",
    years: 4,
    heightPct: "80%",
    barClass: "bg-slate-400",
    textClass: "text-slate-700",
  },
  {
    label: "Negligence (accrued after Mar 24, 2023)",
    years: 2,
    heightPct: "40%",
    barClass: "bg-gradient-to-t from-primary-dark to-primary",
    textClass: "text-primary-dark",
  },
  {
    label: "Wrongful death",
    years: 2,
    heightPct: "40%",
    barClass: "bg-thunder-black",
    textClass: "text-thunder-black",
  },
  {
    label: "Medical malpractice (from discovery)",
    years: 2,
    heightPct: "40%",
    barClass: "bg-thunder-black",
    textClass: "text-thunder-black",
  },
];

const idleTimeStages = [
  {
    stage: "Reply gap",
    manualLeft: "0%",
    manualWidth: "57.5%",
    manualLabel: "Up to ~2.3 days",
    botWidth: "2%",
    botLabel: "1–2 sec",
  },
  {
    stage: "Intake gap",
    manualLeft: "1.5%",
    manualWidth: "36%",
    manualLabel: "~1.5 days",
    botWidth: "2%",
    botLabel: "< 1 min",
  },
  {
    stage: "Booking gap",
    manualLeft: "4%",
    manualWidth: "71%",
    manualLabel: "Up to 3 days",
    botWidth: "2%",
    botLabel: "Instant slot",
  },
  {
    stage: "Viability gap",
    manualLeft: "6.5%",
    manualWidth: "93.5%",
    manualLabel: "Up to 4 days",
    botWidth: "2%",
    botLabel: "First minute",
  },
];

export default function HowAiShortensTheSalesCycleThroughBetterLeadQualification() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const faqData = [
    {
      q: "Can a staff member step in during a chatbot conversation?",
      a: "Yes. Every plan includes AI and human takeover, so an intake coordinator can join a live conversation when a prospect needs a person.",
    },
    {
      q: "Which calendars can the chatbot book into?",
      a: "Go Converto books consultations into Google Calendar or Microsoft Outlook, and the Professional plan also includes automated Calendly scheduling.",
    },
    {
      q: "How long does setup take?",
      a: "Training takes about 5 minutes once the website URL is entered, and no developer is required.",
    },
    {
      q: "What does Go Converto cost for a small Florida firm?",
      a: "Professional runs $42 a month billed at $499 annually and covers 1,000 visitors a month. Advanced runs $83 a month billed at $999 annually and covers 2,500 visitors. Every plan starts with a 14 day free trial.",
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
          {
            label:
              "How AI Shortens the Sales Cycle Through Better Lead Qualification",
          },
        ]}
        title="How AI Shortens the Sales Cycle Through Better Lead Qualification"
        image="/assets/static-blog/how-ai-shortens-sales-cycle-through-better-lead-qualification.webp"
        imageAlt="AI chatbot robot sitting at a laptop pointing to a digital screen displaying leads, a lead qualification funnel, and a sales cycle chart."
      />

      <article className="bg-white py-10 lg:py-16 text-gray-800 antialiased">
        <Container>
          <BlogPostShell slug="how-ai-shortens-the-sales-cycle-through-better-lead-qualification">

            {/* --- Meta Header --- */}
            <div className="mb-8 border-b border-gray-100 pb-8">
              <div className="flex flex-wrap items-center gap-3 mb-4">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-primary-dark">
                  <HiOutlineScale className="h-3.5 w-3.5" />
                  Go Converto | Legal Intake &amp; Lead Qualification
                </span>
                <span className="text-xs font-medium text-gray-500">
                  Sales Velocity &amp; Intake Automation
                </span>
              </div>

              <h1 className="text-3xl font-extrabold tracking-tight text-thunder-black sm:text-4xl lg:text-5xl leading-tight mb-4 text-left">
                How AI Shortens the Sales Cycle Through Better Lead Qualification
              </h1>

              <div className="flex flex-wrap items-center justify-between gap-4 text-sm text-gray-600">
                <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-gray-500">
                  <span className="flex items-center gap-1">
                    <HiOutlineCalendar className="h-4 w-4 text-primary" />
                    Published: December 8, 2026
                  </span>
                  <span className="flex items-center gap-1">
                    <HiOutlineClock className="h-4 w-4 text-primary" />
                    Updated: December 8, 2026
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
                  src="/assets/static-blog/how-ai-shortens-sales-cycle-through-better-lead-qualification.webp"
                  alt="AI chatbot robot sitting at a laptop pointing to a digital screen displaying leads, a lead qualification funnel, and a sales cycle chart."
                  title="How AI Shortens the Sales Cycle Through Better Lead Qualification"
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
                  Caption: Accelerate deal velocity and shorten your sales cycle with automated AI lead qualification.
                </p>
                <p className="mt-1 text-xs text-gray-500 text-center">
                  Description: Discover how AI chatbots shorten the B2B sales cycle by automating lead qualification, filtering high-intent prospects, and accelerating pipeline conversions.
                </p>
              </div>
            </div>

            {/* --- Lead Paragraph --- */}
            <div className="mb-8 rounded-xl bg-blue-50/60 p-6 border-l-4 border-primary">
              <p className="text-base sm:text-lg leading-relaxed font-medium text-gray-800 text-justify">
                AI shortens the sales cycle by qualifying a lead during the first conversation instead of days later. It checks fit, urgency, and filing deadlines on the spot, keeps unqualified inquiries off the calendar, and books ready prospects at once, which removes the idle waiting that stretches most legal sales cycles.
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
                  "Most of a legal sales cycle is waiting, not selling.",
                  "Qualifying inside the first chat closes the reply, intake, and booking gaps together.",
                  "Screening for county, incident date, and practice area keeps wrong-fit matters off the attorney’s calendar.",
                  "A finished case summary shortens the consultation itself.",
                  "Florida’s 2-year negligence deadline turns slow intake into a viability risk.",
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

            {/* --- Section 1: Most of a Legal Sales Cycle Is Queue Time --- */}
            <section className="mb-12">
              <h2 className="mb-4 text-2xl sm:text-3xl font-extrabold text-thunder-black tracking-tight text-left">
                Most of a Legal Sales Cycle Is Queue Time
              </h2>
              <div className="space-y-4 text-base leading-relaxed text-gray-700">
                <p className="text-justify">
                  <span className="float-left mr-3 text-5xl font-extrabold leading-none text-primary">
                    G
                  </span>
                  uess the time between a stranger typing a firm&apos;s name into Google and that same stranger signing a retainer. That&apos;s the sales cycle. On a calendar, it looks like a long time. Under a stopwatch, the actual time the lawyer spends selling it is just one meeting, maybe two.
                </p>
                <p className="text-justify">
                  Everything else is queue time. Somebody waits for a callback. Somebody repeats their story to a second person. Somebody waits for a Thursday opening. And the longest wait belongs to the firm, which learns halfway through a consultation that the matter was never one it could take.
                </p>
                <p className="text-justify">
                  One honest caveat before we go further. No public benchmark gives a clean average of days from inquiry to signed retainer for Florida firms, and anyone handing you a tidy number is guessing. What research does show is where firms stall. Clio&apos;s{" "}
                  <a
                    href="https://www.clio.com/blog/fall-in-love-client-intake-process/"
                    target="_blank"
                    rel="nofollow noopener noreferrer"
                    className="font-bold text-primary-dark hover:underline"
                  >
                    2024 Legal Trends Report
                  </a>{" "}
                  found that 67% of law firms never answered a prospective client&apos;s email, and nearly half couldn&apos;t be reached by phone.
                </p>
                <p className="text-justify font-semibold text-thunder-black">
                  4 gaps account for most of the drag, and they will anchor the rest of this piece.
                </p>
              </div>

              <ul className="my-5 space-y-2.5">
                <li className="flex items-start gap-2.5 text-base text-gray-700">
                  <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-primary" />
                  <span className="text-justify">
                    <strong className="text-thunder-black">The reply gap</strong> is the wait for any first answer.
                  </span>
                </li>
                <li className="flex items-start gap-2.5 text-base text-gray-700">
                  <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-primary" />
                  <span className="text-justify">
                    <strong className="text-thunder-black">The intake gap</strong> is the wait while a person collects the same facts in installments.
                  </span>
                </li>
                <li className="flex items-start gap-2.5 text-base text-gray-700">
                  <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-primary" />
                  <span className="text-justify">
                    <strong className="text-thunder-black">The booking gap</strong> is the wait for a consultation slot that suits both sides.
                  </span>
                </li>
                <li className="flex items-start gap-2.5 text-base text-gray-700">
                  <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-primary" />
                  <span className="text-justify">
                    <strong className="text-thunder-black">The viability gap</strong> is the wait to learn whether the matter fits the firm at all.
                  </span>
                </li>
              </ul>

              {/* NUMBERS WORTH KEEPING IN VIEW */}
              <div className="my-8 rounded-2xl border border-gray-200 bg-gray-50 p-6 shadow-sm">
                <div className="mb-4 text-xs font-bold tracking-widest text-primary-dark uppercase flex items-center gap-1.5">
                  <HiOutlineChartBar className="h-4 w-4" />
                  NUMBERS WORTH KEEPING IN VIEW
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="rounded-xl bg-white p-5 shadow-sm border border-gray-100">
                    <span className="text-xs font-extrabold uppercase tracking-wider text-primary-dark">
                      01
                    </span>
                    <div className="text-3xl font-black text-primary-dark my-1">
                      <AnimatedCounter target={67} suffix="%" />
                    </div>
                    <p className="text-xs sm:text-sm text-gray-600 leading-snug text-justify">
                      of law firms never answered a prospective client&apos;s email in Clio&apos;s 2024 findings.
                    </p>
                  </div>
                  <div className="rounded-xl bg-white p-5 shadow-sm border border-gray-100">
                    <span className="text-xs font-extrabold uppercase tracking-wider text-primary-dark">
                      02
                    </span>
                    <div className="text-3xl font-black text-primary-dark my-1">
                      7 in 10
                    </div>
                    <p className="text-xs sm:text-sm text-gray-600 leading-snug text-justify">
                      qualifying conversations on Go Converto happen outside 9 to 5 business hours.
                    </p>
                  </div>
                  <div className="rounded-xl bg-white p-5 shadow-sm border border-gray-100">
                    <span className="text-xs font-extrabold uppercase tracking-wider text-primary-dark">
                      03
                    </span>
                    <div className="text-3xl font-black text-primary-dark my-1">
                      <AnimatedCounter target={2} suffix=" years" />
                    </div>
                    <p className="text-xs sm:text-sm text-gray-600 leading-snug text-justify">
                      is Florida&apos;s filing window for general negligence claims accruing after March 24, 2023.
                    </p>
                  </div>
                  <div className="rounded-xl bg-white p-5 shadow-sm border border-gray-100">
                    <span className="text-xs font-extrabold uppercase tracking-wider text-primary-dark">
                      04
                    </span>
                    <div className="text-3xl font-black text-primary-dark my-1">
                      1 to 2 sec
                    </div>
                    <p className="text-xs sm:text-sm text-gray-600 leading-snug text-justify">
                      is the typical time Go Converto takes to answer a visitor who starts typing.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* --- Section 2: Why doesn't a faster reply fix all of this? --- */}
            <section className="mb-12">
              <h2 className="mb-4 text-2xl sm:text-3xl font-extrabold text-thunder-black tracking-tight text-left">
                Why doesn&apos;t a faster reply fix all of this?
              </h2>
              <div className="space-y-4 text-base leading-relaxed text-gray-700">
                <p className="text-justify">
                  Speed gets the headlines, and we have given it plenty of ink already. Our piece on{" "}
                  <Link
                    href="/blog/how-ai-identifies-high-intent-leads-automatically"
                    className="font-bold text-primary-dark hover:underline"
                  >
                    how AI identifies high-intent leads automatically
                  </Link>{" "}
                  covers the 5-minute window, and our breakdown of{" "}
                  <Link
                    href="/blog/how-ai-improves-lead-scoring-accuracy"
                    className="font-bold text-primary-dark hover:underline"
                  >
                    how AI improves lead scoring accuracy
                  </Link>{" "}
                  covers how a model ranks who deserves the first call. Both are about the front door. This piece is about the house behind it.
                </p>
                <p className="text-justify">
                  Here is the trouble with speed alone. A fast hello that qualifies nothing only relocates the wait. The visitor gets an instant greeting and then lands in the same queue for the intake call, the same scheduling thread, the same dilatory Thursday opening. The cycle feels brisk for ninety seconds and then goes back to dawdling.
                </p>
              </div>

              {/* Quote Callout Box: Joshua Lenon */}
              <div className="my-6 rounded-2xl bg-gradient-to-r from-gray-900 to-thunder-black p-6 text-white shadow-lg border-l-4 border-primary">
                <p className="text-lg font-semibold italic leading-relaxed text-blue-50 text-justify">
                  &ldquo;Clients today expect timely responses and clear communication from their law firms&hellip;&rdquo;
                </p>
                <p className="mt-3 text-xs text-gray-400 font-medium">
                  Joshua Lenon, Lawyer in Residence at Clio, reported by{" "}
                  <a
                    href="https://thelawyermag.com/au/practice-areas/tmt-telecoms-media-technology/clios-legal-trends-report-covers-tech-adoption-and-client-expectations/511117"
                    target="_blank"
                    rel="nofollow noopener noreferrer"
                    className="underline text-primary hover:text-white"
                  >
                    The Lawyer Magazine
                  </a>
                </p>
              </div>

              <p className="text-base leading-relaxed text-gray-700 text-justify">
                Timely and clear are two separate jobs. A reply handles timeliness. Clarity depends on knowing what the prospect actually needs, which means qualification has to happen inside that first exchange and not after it. So what does a well-built chatbot actually ask?
              </p>
            </section>

            {/* --- Section 3: The Core Intake Questions an AI Legal Chatbot Needs to Ask --- */}
            <section className="mb-12">
              <h2 className="mb-4 text-2xl sm:text-3xl font-extrabold text-thunder-black tracking-tight text-left">
                The Core Intake Questions an AI Legal Chatbot Needs to Ask
              </h2>
              <div className="space-y-4 text-base leading-relaxed text-gray-700">
                <p className="text-justify">
                  Go Converto begins by scanning the firm&apos;s own website, so it already knows the practice areas, the service area, and the answers to common questions. On its{" "}
                  <Link
                    href="/industries/law-firm"
                    className="font-bold text-primary-dark hover:underline"
                  >
                    law firm setup
                  </Link>
                  , it then asks about incident dates, geographic jurisdiction, and the legal issue, and it filters out inquiries beyond the firm&apos;s jurisdiction or practice areas.
                </p>
                <p className="text-justify">
                  Each question below settles something specific, and every settled question deletes a wait. The greeting itself handles the reply gap, so the table covers the other three.
                </p>
              </div>

              {/* Core Intake Questions Table */}
              <div className="my-8 overflow-x-auto rounded-2xl border border-gray-200 shadow-sm">
                <table className="w-full text-left text-sm text-gray-700 border-collapse min-w-[600px]">
                  <thead>
                    <tr className="bg-thunder-black text-white text-xs uppercase tracking-wider">
                      <th className="p-4 font-bold w-[28%]">Question the chatbot asks</th>
                      <th className="p-4 font-bold bg-gray-800 w-[54%]">What it settles</th>
                      <th className="p-4 font-bold bg-primary-dark w-[18%]">Gap it closes</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {intakeQuestionsRows.map((row, idx) => (
                      <tr
                        key={row.question}
                        className={`${
                          idx % 2 === 0 ? "bg-white" : "bg-gray-50/50"
                        } hover:bg-gray-50`}
                      >
                        <td className="p-4 font-semibold text-gray-900">
                          {row.question}
                        </td>
                        <td className="p-4 text-gray-700">{row.settles}</td>
                        <td className="p-4 font-bold text-primary-dark">{row.gap}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="space-y-4 text-base leading-relaxed text-gray-700">
                <p className="text-justify">
                  The first question carries more weight than it looks. Florida&apos;s HB 837, signed March 24, 2023, cut the filing window for general negligence claims from 4 years to 2 for causes of action accruing after that date, as the{" "}
                  <a
                    href="https://www.flsenate.gov/Committees/BillSummaries/2023/html/837"
                    target="_blank"
                    rel="nofollow noopener noreferrer"
                    className="font-bold text-primary-dark hover:underline"
                  >
                    Florida Senate&apos;s bill summary
                  </a>{" "}
                  explains. The same law moved Florida to modified comparative negligence, so in outside medical negligence cases, a claimant found more than 50% at fault for their own harm recovers nothing under{" "}
                  <a
                    href="https://flsenate.gov/Laws/Statutes/2026/768.81"
                    target="_blank"
                    rel="nofollow noopener noreferrer"
                    className="font-bold text-primary-dark hover:underline"
                  >
                    section 768.81 of the Florida Statutes
                  </a>
                  . The chart a little further down shows how sharply the first window narrowed.
                </p>
                <p className="text-justify">
                  A chatbot does not judge fault and should never pretend to. What it can do is capture the facts early enough that an attorney sees a hard liability picture on day one instead of day nine. Because the bot speaks to prospective clients on a firm&apos;s behalf, it should also say plainly that it is an AI and not a lawyer, the disclosure the Florida Bar called for in its January 2024 ethics opinion. We walked through that opinion in{" "}
                  <Link
                    href="/blog/why-every-law-firm-website-needs-an-ai-chatbot"
                    className="font-bold text-primary-dark hover:underline"
                  >
                    why every law firm website needs an AI chatbot
                  </Link>
                  , so we won&apos;t retread it here.
                </p>
              </div>

              {/* Chart 1: Vertical Bar Chart of Florida Filing Windows in Years */}
              <div
                className="my-8 rounded-2xl border border-gray-200 bg-white p-6 shadow-md"
                role="img"
                aria-label="Vertical bar chart of Florida filing windows in years"
              >
                <h3 className="mb-1 text-base sm:text-lg font-extrabold text-thunder-black text-left">
                  Florida Statute of Limitations Filing Windows
                </h3>
                <p className="mb-6 text-xs text-gray-500 text-left">
                  Years to file under Florida law (HB 837 impact on general negligence)
                </p>

                <div className="relative h-56 sm:h-64 grid grid-cols-4 items-end gap-3 sm:gap-6 border-b border-gray-300 px-2 sm:px-4 pt-8">
                  <div className="absolute inset-x-0 bottom-[80%] border-t border-dashed border-gray-200 pointer-events-none" />
                  <div className="absolute inset-x-0 bottom-[60%] border-t border-dashed border-gray-200 pointer-events-none" />
                  <div className="absolute inset-x-0 bottom-[40%] border-t border-dashed border-gray-200 pointer-events-none" />
                  <div className="absolute inset-x-0 bottom-[20%] border-t border-dashed border-gray-200 pointer-events-none" />

                  {filingWindowBars.map((bar, idx) => (
                    <div
                      key={bar.label}
                      className="flex flex-col items-center h-full justify-end"
                    >
                      <span
                        className={`mb-2 text-xs sm:text-base font-black ${bar.textClass}`}
                      >
                        <AnimatedCounter target={bar.years} suffix=" years" />
                      </span>
                      <motion.div
                        initial={{ height: "0%" }}
                        whileInView={{ height: bar.heightPct }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.85 + idx * 0.1, ease: "easeOut" }}
                        className={`w-full max-w-[84px] rounded-t-xl shadow-sm ${bar.barClass}`}
                      />
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-4 gap-2 sm:gap-6 mt-3 text-center px-1 sm:px-4">
                  {filingWindowBars.map((bar) => (
                    <div
                      key={bar.label}
                      className="text-[10px] sm:text-xs font-semibold text-gray-700 leading-snug"
                    >
                      {bar.label}
                    </div>
                  ))}
                </div>
              </div>

              <p className="mb-8 text-base leading-relaxed text-gray-700 text-justify">
                Those questions cost a visitor about a minute. The consultation they protect costs a firm far more, which is where we turn next.
              </p>

              {/* CTA Box 1 */}
              <div className="mb-12 rounded-2xl bg-gradient-to-r from-primary-dark via-primary to-blue-600 p-6 sm:p-8 text-white shadow-xl text-center sm:text-left flex flex-col sm:flex-row items-center justify-between gap-6">
                <div className="space-y-1.5">
                  <h3 className="text-xl sm:text-2xl font-bold text-white">
                    Let your website ask the first 5 questions
                  </h3>
                </div>
                <Link
                  href="/start-free-trial"
                  className="shrink-0 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-extrabold text-primary-dark shadow-md transition-all hover:bg-gray-100 hover:scale-105"
                >
                  Start your free trial
                  <HiArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </section>

            {/* --- Section 4: Unqualified Consultations Cost Your Firm Twice on the Calendar --- */}
            <section className="mb-12">
              <h2 className="mb-4 text-2xl sm:text-3xl font-extrabold text-thunder-black tracking-tight text-left">
                Unqualified Consultations Cost Your Firm Twice on the Calendar
              </h2>
              <div className="space-y-4 text-base leading-relaxed text-gray-700">
                <p className="text-justify">
                  A consultation slot is the scarcest thing a firm owns. Hand one to a prospect whose crash happened in Savannah, or whose deadline lapsed last spring, and the firm pays twice. Once for the hour spent. Again for the Tampa client who could not get that hour.
                </p>
                <p className="text-justify">
                  The chart below is our working model, built from the published benchmarks above and the transcripts we review, so treat it as an audit template and not a promise. Pull your own timestamps for the same four stages and see which bars look like yours.
                </p>
              </div>

              {/* Chart 2: Range Chart of Idle Time by Stage */}
              <div
                className="my-8 rounded-2xl border border-gray-200 bg-white p-5 sm:p-8 shadow-md"
                role="img"
                aria-label="Range chart of idle time by stage for manual versus chatbot assisted intake"
              >
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">
                  <div>
                    <h3 className="text-base sm:text-lg font-extrabold text-thunder-black text-left">
                      Idle time by stage: Manual vs. Chatbot assisted intake
                    </h3>
                    <p className="text-xs text-gray-500 text-left">
                      Idle time between inquiry and the end of each stage (0 to 4 days)
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-gray-700">
                    <span className="inline-flex items-center gap-1.5">
                      <span className="h-3 w-5 rounded-sm bg-orange-600 inline-block" />
                      Manual intake
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <span className="h-3 w-5 rounded-sm bg-primary-dark inline-block" />
                      Chatbot assisted intake
                    </span>
                  </div>
                </div>

                <div className="space-y-5">
                  {idleTimeStages.map((item, idx) => (
                    <div key={item.stage} className="space-y-1.5">
                      <div className="flex items-center justify-between text-xs sm:text-sm font-bold text-thunder-black">
                        <span>{item.stage}</span>
                        <span className="text-[11px] sm:text-xs font-semibold text-gray-500">
                          <span className="text-orange-600">{item.manualLabel}</span> vs.{" "}
                          <span className="text-primary-dark font-bold">{item.botLabel}</span>
                        </span>
                      </div>

                      <div className="rounded-xl bg-amber-50/50 border border-amber-100 p-2 space-y-1.5">
                        {/* Manual intake range */}
                        <div className="relative h-4 w-full rounded bg-white/80 overflow-hidden">
                          <motion.div
                            initial={{ scaleX: 0 }}
                            whileInView={{ scaleX: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.9 + idx * 0.1, ease: "easeOut" }}
                            style={{
                              left: item.manualLeft,
                              width: item.manualWidth,
                              originX: 0,
                            }}
                            className="absolute top-0 bottom-0 rounded bg-orange-600 shadow-sm"
                          />
                        </div>
                        {/* Chatbot assisted intake */}
                        <div className="relative h-3.5 w-full rounded bg-white/80 overflow-hidden">
                          <motion.div
                            initial={{ scaleX: 0 }}
                            whileInView={{ scaleX: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, ease: "easeOut" }}
                            style={{
                              left: "0%",
                              width: item.botWidth,
                              originX: 0,
                            }}
                            className="absolute top-0 bottom-0 rounded bg-primary-dark"
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* X-Axis */}
                <div className="mt-4 flex justify-between border-t border-gray-200 pt-2 text-[11px] sm:text-xs font-medium text-gray-500">
                  <span>0</span>
                  <span>1 day</span>
                  <span>2 days</span>
                  <span>3 days</span>
                  <span>4 days</span>
                </div>
                <p className="mt-1 text-center text-xs text-gray-500 italic">
                  Idle time between inquiry and the end of each stage
                </p>
              </div>

              <p className="text-base leading-relaxed text-gray-700 text-justify">
                Notice which bar stretches furthest. The viability gap runs widest under manual intake because it usually closes at the consultation or after an attorney&apos;s review, the costliest moment to learn anything. A chatbot moves that discovery to the first minute. The reply, intake, and booking gaps shrink for a gentler reason, which is that nobody has to wait for a person to become free.
              </p>
            </section>

            {/* --- Section 5: Good Leads Wilt in Voicemail Tag Unless Booking Happens Inside the Chat --- */}
            <section className="mb-12">
              <h2 className="mb-4 text-2xl sm:text-3xl font-extrabold text-thunder-black tracking-tight text-left">
                Good Leads Wilt in Voicemail Tag Unless Booking Happens Inside the Chat
              </h2>
              <div className="space-y-4 text-base leading-relaxed text-gray-700">
                <p className="text-justify">
                  Once a prospect clears the screen, the cycle&apos;s remaining job is handoff, and handoffs are where good leads wilt in the Florida humidity. Clio&apos;s guidance on{" "}
                  <a
                    href="https://www.clio.com/resources/ai-for-lawyers/ai-lead-generation-law-firms/"
                    target="_blank"
                    rel="nofollow noopener noreferrer"
                    className="font-bold text-primary-dark hover:underline"
                  >
                    AI for client acquisition
                  </a>{" "}
                  names booking a consultation as the single most common point where potential clients stall out. Go Converto treats that moment as part of qualification rather than a separate chore.
                </p>
                <p className="text-justify">
                  Eligible prospects pick a slot right inside the conversation, so the consultation lands on the firm&apos;s calendar without a voicemail tag. The same exchange becomes a case summary with contact details and incident facts, waiting for the paralegal or attorney. Whether the firm sits in Tampa, Orlando, Miami, or Jacksonville, the consultation then opens at legal analysis instead of an opening round of fact gathering.
                </p>
              </div>

              {/* Quote Callout Box: Salman H Saikote */}
              <div className="my-8 rounded-2xl bg-gradient-to-r from-gray-900 to-thunder-black p-6 sm:p-7 text-white shadow-lg border-l-4 border-primary">
                <p className="text-base sm:text-lg font-semibold italic leading-relaxed text-blue-50 text-justify">
                  &ldquo;A firm rarely loses a client during the consultation. It loses them in the hours before anyone asks a question. We built Go Converto to ask those questions immediately and deliver the attorney a finished file.&rdquo;
                </p>
                <p className="mt-3 text-xs sm:text-sm text-primary font-semibold">
                  Salman H Saikote, Managing Partner, Bayshore Communication, the team behind Go Converto
                </p>
              </div>

              <p className="text-base leading-relaxed text-gray-700 text-justify">
                Our surveys of Florida firm accounts running Go Converto point the same direction. Personal injury and family law practices saw the sharpest gains, which fits, since a person in crisis tends to hire whoever engages first.
              </p>
            </section>

            {/* --- Section 6: Where can this go wrong, and how will you know it's working? --- */}
            <section className="mb-12">
              <h2 className="mb-4 text-2xl sm:text-3xl font-extrabold text-thunder-black tracking-tight text-left">
                Where can this go wrong, and how will you know it&apos;s working?
              </h2>
              <div className="space-y-4 text-base leading-relaxed text-gray-700 mb-8">
                <p className="text-justify">
                  A chatbot qualifies as sharply as the rules behind it. Go Converto learns from the firm&apos;s own website, so a stale practice area page produces stale screening. Fix the page first. Then decide what a borderline matter should do. Our view is that a screen should never decline one in silence. Send it to a person with the summary attached.
                </p>
                <p className="text-justify">
                  To know it&apos;s working, watch three timestamps. Inquiry to first reply. Inquiry to booked consultation. Consultation to signed retainer. The first two should collapse. The third should climb, because every consultation left on the calendar now belongs there. If the third slips, the screen is too loose, so tighten the criteria and look again.
                </p>
              </div>

              {/* CTA Box 2 */}
              <div className="mb-12 rounded-2xl bg-thunder-black p-8 text-white shadow-xl text-center space-y-5">
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
                  Shorten your next sales cycle
                </h2>
                <div className="flex flex-wrap items-center justify-center gap-4">
                  <Link
                    href="/start-free-trial"
                    className="inline-flex items-center gap-2 rounded-xl bg-primary px-7 py-3.5 text-sm font-extrabold text-thunder-black shadow-lg transition-all hover:bg-primary-dark hover:text-white hover:scale-105"
                  >
                    Start your free trial
                    <HiArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-7 py-3.5 text-sm font-extrabold text-white shadow-md transition-all hover:bg-white/20"
                  >
                    Talk to our team
                  </Link>
                </div>
              </div>
            </section>

            {/* --- FAQ Section --- */}
            <section className="mb-12">
              <h2 className="mb-6 text-2xl sm:text-3xl font-extrabold text-thunder-black tracking-tight text-center">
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
