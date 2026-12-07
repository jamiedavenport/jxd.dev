// Service pages (/services/<slug>/), keyed by the slugs in `services` from src/lib/catalog.ts.
import { lookup, sections, services, type ServiceSlug } from "@/lib/catalog";
import type { PageCopy, Point, Question, Step } from "@/lib/content-types";
import { plans, type PlanPick } from "@/lib/plans";

type ServiceDetail = PageCopy & {
  serviceType: string;
  audience: string[];
  outcomes: Point[];
  included: Point[];
  steps: Step[];
  /** The plan this service is sold under. Its price and unit come from src/lib/plans.ts. */
  plan: PlanPick;
  faq: Question[];
};

const details: Record<ServiceSlug, ServiceDetail> = {
  mvp: {
    title: "MVP development",
    hero: {
      lead: "MVP development.",
      rest: "Launched in weeks.",
      description:
        "Senior engineers and specialists design, build and launch your first product, then keep improving it every day while you learn from real customers.",
    },
    description:
      "MVP development. Senior engineers and specialists design, build and launch your first product in weeks, with daily releases and a fixed price.",
    serviceType: "MVP development",
    audience: [
      "Funded founders who need a product in front of customers this quarter",
      "Teams with a validated idea and no engineers yet",
      "Companies launching a new product line alongside an existing business",
    ],
    outcomes: [
      {
        title: "Launched in weeks",
        body: "The first change in production within hours, improved every day.",
      },
      {
        title: "Built to last",
        body: "Foundations your future team can extend without a rewrite.",
      },
      {
        title: "Yours from day one",
        body: "Code, accounts and decisions belong to you from the first commit.",
      },
    ],
    included: [
      {
        title: "Product shaping",
        body: "We turn the idea into a scoped first release with a clear success measure.",
      },
      {
        title: "Design and UX",
        body: "Flows and interfaces that feel finished, not like a prototype.",
      },
      {
        title: "Engineering",
        body: "A modern, typed stack with security in the foundations and automated releases from day one.",
      },
      { title: "Launch", body: "Hosting, monitoring, analytics and a calm launch day." },
      {
        title: "Weekly demos",
        body: "Working software every week, with a decision on what comes next.",
      },
    ],
    steps: [
      {
        when: "Day 0",
        title: "Agree",
        body: "One call, then a written plan with scope, timeline and a fixed price.",
      },
      {
        when: "Within 24 hours",
        title: "Onboarded",
        body: "Accounts, tools and a working setup, with security in the foundations.",
      },
      {
        when: "Within hours",
        title: "In production",
        body: "The first screen ships to production within hours of starting.",
      },
      {
        when: "Weeks 1 to 10",
        title: "Build and launch",
        body: "Core features released many times a day, a demo every week, then launch.",
      },
    ],
    plan: { slug: "build", note: "Fixed price agreed before we start." },
    faq: [
      {
        q: "How long does an MVP take?",
        a: "Most first releases take 6 to 10 weeks, depending on scope.",
      },
      {
        q: "Can you work from our designs?",
        a: "Yes. We can build from your designs or design with you from scratch.",
      },
      {
        q: "What happens after launch?",
        a: "We keep building with you, or help you hire a team and hand over.",
      },
      { q: "Do you take equity?", a: "No. We charge for the work, so your cap table stays yours." },
    ],
  },
  prototypes: {
    title: "Prototype to production",
    hero: {
      lead: "Prototype to production.",
      rest: "Ready for customers.",
      description:
        "You built something promising with AI tools or a quick first version. We make it secure, fast and reliable enough for paying customers, without throwing it away.",
    },
    description:
      "Take an AI-built prototype to production. We audit, secure and harden your app so it is ready for paying customers, without throwing your work away.",
    serviceType: "Software modernisation",
    audience: [
      "Founders with an AI-built prototype that customers want to use",
      "Teams whose demo works but whose production app does not",
      "Companies facing a security review or a first enterprise customer",
    ],
    outcomes: [
      {
        title: "Ready for review",
        body: "Authentication, data access and secrets handled properly.",
      },
      {
        title: "Stable in production",
        body: "Monitoring, backups and fixes for the failures that matter.",
      },
      {
        title: "Faster to change",
        body: "A codebase your team can extend without fear.",
      },
    ],
    included: [
      {
        title: "Audit",
        body: "A written review of security, data, architecture and hosting, ranked by risk.",
      },
      {
        title: "Fix or rebuild plan",
        body: "A clear recommendation per area: keep, fix or rebuild.",
      },
      {
        title: "Hardening",
        body: "We fix the highest-risk issues first and document every change.",
      },
      { title: "Production setup", body: "Hosting, monitoring, backups and automated releases." },
      { title: "Handover", body: "A tour of the codebase and a plan for what comes next." },
    ],
    steps: [
      {
        when: "Day 0",
        title: "Agree",
        body: "One call, a look at the app and a fixed price for the audit.",
      },
      {
        when: "Within 24 hours",
        title: "Onboarded",
        body: "Access to the code, hosting and data. The audit starts the same day.",
      },
      {
        when: "Within hours",
        title: "First fix",
        body: "The first fix ships to production within hours of starting.",
      },
      {
        when: "Weeks 1 to 6",
        title: "Harden",
        body: "A ranked plan with a fixed price per phase, riskiest problems fixed first, released daily.",
      },
    ],
    plan: { slug: "build", note: "A short audit first, then a fixed price for each phase." },
    faq: [
      {
        q: "Will you throw away our prototype?",
        a: "Only the parts that cannot be saved. Most of it usually stays.",
      },
      {
        q: "Which AI tools do you work with?",
        a: "Code from any tool. What matters is the code, not where it came from.",
      },
      {
        q: "How fast can you start?",
        a: "We are onboarded within 24 hours of agreement, and the first fix ships to production within hours of starting.",
      },
      {
        q: "Can our own developer join in?",
        a: "Yes. We pair with your team so the knowledge stays with you.",
      },
    ],
  },
  rescue: {
    title: "Project rescue",
    hero: {
      lead: "Project rescue.",
      rest: "Shipping again, fast.",
      description:
        "Deadlines slipping, bugs piling up, a team that has lost confidence. We take stock quickly, stabilise what is there and get releases moving again.",
    },
    description:
      "Software project rescue. We assess a stalled or fragile codebase in days, fix what hurts customers first and get small, safe releases going out every day.",
    serviceType: "Software project rescue",
    audience: [
      "Teams whose launch date keeps moving",
      "Founders who inherited a codebase from an agency or freelancer",
      "Products where every release breaks something else",
    ],
    outcomes: [
      {
        title: "A plan in days",
        body: "An honest view of what works, what does not and what it costs.",
      },
      {
        title: "Fewer incidents",
        body: "The failures that hurt customers are fixed first.",
      },
      { title: "Shipping again", body: "Small, safe releases every day." },
    ],
    included: [
      {
        title: "Rapid assessment",
        body: "Code, infrastructure, backlog and team, reviewed in days.",
      },
      { title: "Stabilisation", body: "Monitoring, error tracking and fixes for critical issues." },
      {
        title: "Release process",
        body: "Automated, repeatable releases so shipping stops being scary.",
      },
      { title: "Backlog triage", body: "A ruthless cut to what matters for the next launch." },
      {
        title: "Team support",
        body: "We work alongside your existing developers, not around them.",
      },
    ],
    steps: [
      {
        when: "Day 0",
        title: "Agree",
        body: "One call and a fixed price for the assessment.",
      },
      {
        when: "Within 24 hours",
        title: "Onboarded",
        body: "Access to the code, infrastructure and backlog. The review starts.",
      },
      {
        when: "Within hours",
        title: "Stabilise",
        body: "Monitoring in place and the first fix shipped within hours of starting.",
      },
      {
        when: "Weeks 1 to 8",
        title: "Recover",
        body: "An agreed plan within days, then small, safe releases every day.",
      },
    ],
    plan: { slug: "build", note: "A short assessment first, then a fixed price for recovery." },
    faq: [
      {
        q: "Do you work with code you did not write?",
        a: "Yes. Rescue work always starts with someone else's code.",
      },
      {
        q: "Will you tell us to rewrite everything?",
        a: "Rarely. A rewrite is the most expensive option and usually not needed.",
      },
      {
        q: "Can you work with our existing agency?",
        a: "Yes, if they are willing. A clean handover helps everyone.",
      },
      {
        q: "How quickly will we see progress?",
        a: "The first fix ships within hours. Most teams see a stable release within two weeks.",
      },
    ],
  },
  engineers: {
    title: "Embedded engineers",
    hero: {
      lead: "Embedded engineers.",
      rest: "Inside your team.",
      description:
        "Experienced engineers who join your stand-ups, work in your tools and raise the pace and the bar, for as long as you need them.",
    },
    description:
      "Embedded senior engineers who join your team, work in your tools and raise the pace and the bar. Billed monthly, no recruiters, no juniors.",
    serviceType: "Software engineering services",
    audience: [
      "Engineering leaders who need to ship a roadmap item sooner",
      "Small teams that need senior judgement without a senior hire",
      "Companies covering a gap while they hire",
    ],
    outcomes: [
      {
        title: "More shipped",
        body: "Senior engineers shipping within hours of starting.",
      },
      {
        title: "A higher bar",
        body: "Better reviews, better architecture, better habits.",
      },
      {
        title: "No long contracts",
        body: "Scale up or down with a month's notice.",
      },
    ],
    included: [
      {
        title: "Senior engineers",
        body: "People with years of production experience, never juniors.",
      },
      { title: "Your rituals", body: "We join your stand-ups, planning and code review." },
      { title: "Your tools", body: "We work in your repositories, tracker and chat." },
      {
        title: "Knowledge sharing",
        body: "Pairing and documentation so skills stay with your team.",
      },
    ],
    steps: [
      { when: "Day 0", title: "Match", body: "A call to understand your team, stack and goals." },
      {
        when: "Within 24 hours",
        title: "Onboarded",
        body: "Access, tools and a working setup inside your team.",
      },
      {
        when: "Within hours",
        title: "In production",
        body: "The first change ships to production within hours of starting.",
      },
      {
        when: "Every day",
        title: "Ship",
        body: "Releases many times a day from your backlog, and progress reported plainly.",
      },
    ],
    plan: { slug: "embedded", note: "Monthly commitments, one month's notice." },
    faq: [
      {
        q: "Is this staff augmentation?",
        a: "Not through recruiters. You work with our own senior engineers.",
      },
      { q: "What is the minimum commitment?", a: "One engineer for one month." },
      {
        q: "Which stacks do you cover?",
        a: "Rust, Swift, Laravel, TypeScript and React, on Cloudflare and most cloud platforms.",
      },
      {
        q: "Can embedded engineers help us hire?",
        a: "Yes. We often help interview and onboard permanent hires.",
      },
    ],
  },
  marketing: {
    title: "Marketing websites",
    hero: {
      lead: "Marketing websites.",
      rest: "Fast and easy to edit.",
      description:
        "Websites that explain your product clearly, load instantly, rank well and turn visitors into leads, built with the same care as the product itself.",
    },
    description:
      "Marketing websites for startups that load instantly, rank well and turn visitors into leads. Designed and built with the same care as your product.",
    serviceType: "Website development",
    audience: [
      "Startups launching or relaunching their brand",
      "Product teams whose website no longer matches the product",
      "Companies whose site is slow, hard to edit or not converting",
    ],
    outcomes: [
      {
        title: "Loads instantly",
        body: "Static pages and careful assets for top performance scores.",
      },
      {
        title: "Built to rank",
        body: "Clean structure, metadata and content that search engines read well.",
      },
      {
        title: "More enquiries",
        body: "Clear messaging and calls to action, measured from launch.",
      },
    ],
    included: [
      { title: "Structure", body: "Sitemap, page plan and messaging hierarchy." },
      { title: "Design", body: "A distinctive look that matches your product." },
      {
        title: "Build",
        body: "A fast, accessible site with an editing workflow your team can use.",
      },
      { title: "Search setup", body: "Metadata, structured data, sitemaps and analytics." },
      { title: "Launch", body: "Redirects, monitoring and a calm switch-over." },
    ],
    steps: [
      { when: "Day 0", title: "Agree", body: "One call, a written plan and a fixed price." },
      {
        when: "Within 24 hours",
        title: "Onboarded",
        body: "Access and tools set up, then goals, audience, sitemap and messaging.",
      },
      {
        when: "Within hours",
        title: "In production",
        body: "The first change ships within hours of starting.",
      },
      {
        when: "Weeks 1 to 6",
        title: "Design and build",
        body: "Key pages designed with you and built, released daily, then launched.",
      },
    ],
    plan: { slug: "build", note: "Fixed price agreed before we start." },
    faq: [
      {
        q: "Can we edit the site ourselves?",
        a: "Yes. We set up an editing workflow that suits your team.",
      },
      { q: "Do you write the copy?", a: "We can, or we can work with your writer." },
      {
        q: "Will our search rankings survive the move?",
        a: "We plan redirects and metadata so existing rankings carry over.",
      },
      { q: "How long does a site take?", a: "Most marketing sites take 4 to 6 weeks." },
    ],
  },
};

/** Every service: its catalog entry, its page content and the plan it is sold under. */
export const servicePages = services.map((entry) => {
  const detail = details[entry.slug];
  return {
    ...entry,
    ...detail,
    hero: { ...detail.hero, secondary: { href: sections.pricing.href, label: "See pricing" } },
    plan: { ...lookup(plans, detail.plan.slug), note: detail.plan.note },
  };
});
export type ServicePage = (typeof servicePages)[number];

/** The aside in the process section of every service page. */
export const ownership = {
  title: "You own everything we build.",
  body: "Code, accounts and decisions are yours from the first commit, and the handover is planned from the start.",
} satisfies Point;
