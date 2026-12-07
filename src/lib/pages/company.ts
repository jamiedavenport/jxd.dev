// Company pages: process, pricing and contact.
import { processLink, sections } from "@/lib/catalog";
import type { Fact, Hero, Point, Question, Step } from "@/lib/content-types";
import { photos } from "@/lib/photos";
import { plans, type PlanSlug } from "@/lib/plans";
import { site } from "@/lib/site";

const planNames = new Intl.ListFormat("en-GB", { type: "conjunction" }).format(
  plans.map((plan) => plan.name),
);

export const processPage = {
  title: "How we work",
  description:
    "How we work: one call and a fixed price, onboarded within 24 hours, in production within hours, releases every day, a weekly demo and a clean handover.",
  hero: {
    lead: "How we work.",
    rest: "Live from day one.",
    description:
      "Every engagement runs the same way. We focus on security at the low level and UX at the high level. We release many times a day, you see it all at a weekly demo, and you own everything from the first commit.",
    secondary: { href: sections.pricing.href, label: "See pricing" },
  } satisfies Hero,
  drawing: "stairs" as const,
  photo: photos.mountains,
  weeks: {
    lead: "From first call to handover.",
    rest: "Six stages, no surprises.",
    items: [
      {
        when: "Day 0",
        title: "Agree",
        body: "One call to understand the problem, your customers and your constraints, then a short written plan with scope, risks and a fixed price you can share with your board. If we are not the right fit, we say so on the call.",
        output: "A plan and a fixed price",
      },
      {
        when: "Within 24 hours",
        title: "Onboarded",
        body: "We join your tools, get access and set up the repository, environments and deployment, so work starts on a setup that runs.",
        output: "A working setup",
      },
      {
        when: "Within hours",
        title: "In production",
        body: "The first change ships to production within hours of starting. Security goes into the foundations from the first commit, not at the end.",
        output: "Live in production",
      },
      {
        when: "Every day",
        title: "Ship",
        body: "We release many times a day. Every week you see a demo of working software, decide what comes next, and we adjust the plan in the open.",
        output: "Daily releases, a weekly demo",
      },
      {
        when: "Launch",
        title: "Launch",
        body: "We harden performance, accessibility and security, set up monitoring, and launch with you.",
        output: "A launched product",
      },
      {
        when: "Handover",
        title: "Handover",
        body: "We document the system, help you hire, and pair with your new engineers until they are confident on their own.",
        output: "Your team at the helm",
      },
    ] satisfies (Step & { output: string })[],
  },
  principles: {
    lead: "What stays true throughout.",
    rest: "Five promises in every engagement.",
    items: [
      {
        title: "Production from day one",
        body: "The first change is live within hours of starting and the product improves many times a day, so nothing waits for a big reveal.",
      },
      {
        title: "A demo every week",
        body: "You see working software every week and decide what comes next.",
      },
      {
        title: "Work with the engineer doing the work",
        body: "No account managers and no hand-offs. You talk to the people building your product.",
      },
      {
        title: "You own everything",
        body: "The code, the accounts and the decisions are yours from the first commit.",
      },
      { title: "No equity", body: "We charge for the work. Your cap table stays yours." },
    ] satisfies Point[],
  },
  weekly: {
    lead: "What you get every week.",
    rest: "The same pace, whatever the project.",
    items: [
      "A live demo of working software",
      "Release notes in plain English",
      "An updated plan and spend to date",
      "A list of decisions we need from you",
      "Access to every repository, board and environment",
      "A direct line to the engineers on Slack",
    ],
    tools: ["Slack", "Linear", "GitHub", "Loom", "Figma", "Google Meet"],
  },
  faq: {
    lead: "Questions about the process.",
    rest: "Straight answers.",
    items: [
      {
        q: "How fast can you start?",
        a: "We are onboarded within 24 hours of agreement, and the first change ships to production within hours of starting.",
      },
      {
        q: "How involved do I need to be?",
        a: "About an hour a week: the weekly demo plus quick answers on Slack. We keep a short list of decisions we need from you.",
      },
      {
        q: "What if priorities change mid-project?",
        a: "They usually do. We re-plan at every demo and show you what a change does to scope, time and price before we make it.",
      },
      {
        q: "Can we start with something small?",
        a: "Yes. A first phase can be as small as a single feature, quoted on its own before you commit to more.",
      },
      {
        q: "What happens after handover?",
        a: "You can keep us on for ongoing work, call on us when you need help, or run everything yourselves.",
      },
    ] satisfies Question[],
  },
};

export const pricingPage = {
  title: "Pricing",
  description:
    "Two ways to work with JXD: product builds from £20,000 per project, or embedded senior engineers from £1,000 per engineer per day. No hidden extras.",
  hero: {
    lead: "Pricing.",
    rest: "Two clear offers.",
    description:
      "Product builds start with a fixed quote. Embedded engineers are billed by the day. Pick the way of working that fits where you are, and change it as you grow.",
    secondary: processLink,
  } satisfies Hero,
  comparison: {
    lead: "What each plan includes.",
    rest: "Side by side.",
    caption: `What is included in the ${planNames} plans`,
    rows: [
      {
        feature: "Typical length",
        values: { build: "6 to 10 weeks", embedded: "Ongoing" },
      },
      {
        feature: "Pricing",
        values: { build: "Fixed price per phase", embedded: "Day rate" },
      },
      {
        feature: "Product and UX design",
        values: { build: "Included", embedded: "On request" },
      },
      {
        feature: "Engineering",
        values: { build: "Included", embedded: "Included" },
      },
      {
        feature: "Weekly demos",
        values: { build: "Every week", embedded: "Every week" },
      },
      {
        feature: "Production deployment",
        values: { build: "Included", embedded: "Included" },
      },
      { feature: "Launch support", values: { build: true, embedded: true } },
      { feature: "Help hiring your team", values: { build: true, embedded: true } },
      {
        feature: "Handover and documentation",
        values: { build: true, embedded: true },
      },
    ] satisfies { feature: string; values: Record<PlanSlug, string | boolean> }[],
  },
  how: {
    lead: "How we price.",
    rest: "Agreed in writing before we start.",
    items: [
      {
        title: "Fixed quotes",
        body: "After the first call we send a written plan with a fixed price. If the scope changes, we agree a new price before doing the work.",
      },
      {
        title: "Simple payment terms",
        body: "Half the price upfront and half on delivery. Embedded engineers are invoiced monthly in advance for the days agreed.",
      },
      {
        title: "No lock-in",
        body: "You own the code from day one. Stop after any phase and keep everything we have built.",
      },
      {
        title: "Prices in pounds",
        body: "Every price is in pounds and excludes VAT, wherever you are based.",
      },
    ] satisfies Point[],
  },
  faq: {
    lead: "Pricing questions.",
    rest: "Straight answers.",
    items: [
      {
        q: "Why do you publish prices?",
        a: "Because it saves everyone time. You know roughly what to expect before the first call.",
      },
      {
        q: "What makes a project cost more?",
        a: "Complex integrations, strict compliance needs and tight deadlines. We explain the drivers in every quote.",
      },
      {
        q: "Do you offer discounts for early-stage startups?",
        a: "No. We would rather scope a smaller first phase than cut the price of the work.",
      },
      {
        q: "Can we pay monthly?",
        a: "Embedded work is billed monthly. Product builds can be split into monthly milestones on request.",
      },
    ] satisfies Question[],
  },
};

const promise = "You get a clear yes or no on the call.";

export const contactPage = {
  title: "Contact",
  description:
    "Tell us what you need. Book a 30-minute call with JXD and get a clear yes or no on the call. Say yes and we are onboarded within 24 hours.",
  hero: {
    lead: "Contact.",
    rest: "Tell us what you need.",
    description:
      "Book a call or email us. You talk to the engineer who would do the work and get a clear yes or no on the call. Say yes and we are onboarded within 24 hours.",
    primary: false,
  } satisfies Hero,
  call: { title: "Book a 30-minute call with the engineer who would do the work." },
  email: {
    title: "Or email us what you need.",
    body: "A few sentences is enough: what you want to build, who it is for and any deadlines.",
  },
  promise,
  /** Beside the booking button on the call card. */
  facts: [
    { label: "Based in", value: site.location },
    { label: "Reply", value: promise },
  ] satisfies Fact[],
  faq: {
    lead: "What happens after you enquire.",
    rest: "No sales process.",
    items: [
      {
        q: "Who will reply?",
        a: "The engineer who would lead your project, not a salesperson.",
      },
      {
        q: "How quickly will I hear back?",
        a: "Within two working days, usually sooner. We book a call, and you get a clear yes or no on it, with a reason either way.",
      },
      {
        q: "How soon can you start?",
        a: "We are onboarded within 24 hours of agreement, and the first change ships to production within hours of starting.",
      },
      {
        q: "What should I include?",
        a: "What you want to build, who it is for, any deadlines and what you expect to spend. A few sentences is enough.",
      },
      {
        q: "Will you sign an NDA?",
        a: "Yes. We are happy to sign a mutual NDA before you share details.",
      },
    ] satisfies Question[],
  },
};
