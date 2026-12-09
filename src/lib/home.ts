// Homepage content. The open source section shows the tools in src/lib/pages/tools.ts.
import paul from "@/assets/people/paul-osullivan-sweeney.png";
import { processLink } from "@/lib/catalog";
import type { Fact, Point, Question, Quote, Stat, Step } from "@/lib/content-types";
import { site } from "@/lib/site";

export const hero = {
  ...site.headline,
  description:
    "We design and build products for funded startups and growing teams. Senior engineers and modern tooling, releasing to production many times a day, so you see real progress from day one.",
  secondary: processLink,
};

// Approved by Paul O'Sullivan-Sweeney (Founder, Auvia), with his photo, on 2026-12-07.
export const testimonial = {
  text: "We had an AI agent that worked and nothing around it. A week later we had a website we could put in front of law firms and a dashboard they could use. Same engineer since, and no time lost re-explaining anything.",
  name: "Paul O'Sullivan-Sweeney",
  role: "Founder, Auvia",
  // From the Auvia about page (auvia.io/about).
  photo: paul,
} satisfies Quote;

export const proof = {
  lead: "Why teams choose us.",
  rest: "We have been in your seat.",
  items: [
    {
      value: "Ex-founders",
      caption: "Run by people who have founded and run startups, so we build like owners.",
    },
    {
      value: "1 to 200k",
      caption: "The size of the teams we have worked in, from solo products to global enterprises.",
    },
    {
      value: "10+ years",
      caption: "Of senior engineering on every project, across startups, scaleups and enterprises.",
    },
  ] satisfies Stat[],
};

export const process = {
  lead: "How we work.",
  rest: "Fast from the first hour.",
  steps: [
    {
      when: "Day 0",
      title: "Agree",
      body: "One call, a written plan and a price. Say yes and we start.",
    },
    {
      when: "Within 24 hours",
      title: "Onboarded",
      body: "Access, tools and a working setup, within 24 hours of agreement.",
    },
    {
      when: "Within hours",
      title: "In production",
      body: "The first change reaches production within hours of starting.",
    },
    {
      when: "Every day",
      title: "Ship",
      body: "Releases many times a day, and a demo every week.",
    },
  ] satisfies Step[],
  /** What we care about, at the two ends of the stack. */
  focus: [
    {
      title: "Security, low down",
      body: "Access, data and dependencies locked down from the first commit, where problems are cheapest to stop.",
    },
    {
      title: "UX, up top",
      body: "Every screen gets the care AI alone misses, because that is where your customers decide.",
    },
  ] satisfies Point[],
};

export const pricing = {
  lead: "Ways to work with us.",
  rest: "Clear prices, agreed before we start.",
};

export const openSource = {
  lead: "Our own tools.",
  rest: "Open source, and the first proof of how we build.",
};

export const latestPosts = {
  lead: "From our blog.",
  rest: "What we learn building with agents.",
};

export const about = {
  lead: "Who we are.",
  rest: "Ex-founders who build like it is our own product.",
  founder: {
    name: site.author.name,
    role: "Founder",
    bio: [
      "Jamie has built products as a startup founder, inside fast-growing startups and at large enterprises.",
      "JXD brings that experience to teams who need to move fast without cutting corners.",
    ],
    facts: [
      { label: "Based in", value: site.location },
      { label: "Focus", value: "Product engineering and UX" },
      { label: "Stack", value: "Rust, Swift, Laravel, TypeScript, React" },
    ] satisfies Fact[],
  },
  team: {
    title: "A team of senior engineers and specialists",
    body: "Every project is built by experienced engineers, with specialists brought in when the work needs them.",
  },
};

export const faq = {
  lead: "Common questions.",
  rest: "Straight answers.",
  items: [
    {
      q: "How quickly can you start?",
      a: "We are onboarded within 24 hours of agreement, with changes in production within hours.",
    },
    { q: "Do we own the code?", a: "Yes. Everything we build is yours from the first commit." },
    {
      q: "How do you use AI?",
      a: "AI speeds up the routine work. Experienced engineers make every decision and review every change.",
    },
    {
      q: "What does a project cost?",
      a: "Most product builds land between £20,000 and £60,000. We agree a fixed price before we start.",
    },
    { q: "Do you take equity?", a: "No. We charge for the work, so your cap table stays yours." },
    {
      q: "What happens after launch?",
      a: "We can keep building with you, or help you hire a team and hand over cleanly.",
    },
  ] satisfies Question[],
};

/** The closing call to action's default copy. */
export const contact = {
  lead: "Tell us what you need.",
  rest: "A clear yes or no on the call.",
};
