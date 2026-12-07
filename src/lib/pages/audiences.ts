// "Who we help" pages (/for/<slug>/), keyed by the slugs in `audiences` from src/lib/catalog.ts.
import { audiences, lookup, processLink, type AudienceSlug, type ServiceSlug } from "@/lib/catalog";
import type { PageCopy, Point, Question, Stat } from "@/lib/content-types";
import { plans, type PlanPick } from "@/lib/plans";

type AudienceDetail = PageCopy & {
  problems: Point[];
  services: ServiceSlug[];
  proof: Stat[];
  /** The plan most teams like this start on, and why it fits them. */
  plan: PlanPick;
  faq: Question[];
};

const details: Record<AudienceSlug, AudienceDetail> = {
  startups: {
    title: "Software development for startups",
    description:
      "Your founding engineering team, from day one. We build your product with senior engineers and AI, then help you hire the team that takes over. No equity.",
    hero: {
      lead: "Your founding team.",
      rest: "From day one.",
      description:
        "We build your product with senior engineers and AI, then help you hire the team that takes it over. No equity.",
    },
    problems: [
      {
        title: "Hiring takes months",
        body: "You need a product in front of customers long before a team is in place.",
      },
      {
        title: "Prototypes break",
        body: "What worked in a demo falls over with real users and real data.",
      },
      {
        title: "You should be selling",
        body: "Every hour spent managing freelancers is an hour away from customers.",
      },
    ],
    services: ["mvp", "prototypes", "engineers"],
    proof: [
      { value: "6 to 10", caption: "Weeks from first call to launch, for most first releases." },
      {
        value: "0%",
        caption: "Equity we take. We charge for the work, so your cap table stays yours.",
      },
      {
        value: "100%",
        caption: "Of the code, accounts and decisions belong to you.",
      },
    ],
    plan: {
      slug: "build",
      note: "A fixed-price first release, then a planned handover to your own team.",
    },
    faq: [
      {
        q: "We have not raised yet. Can we still work together?",
        a: "We work best with funded teams, so we may suggest waiting or starting with a small first phase.",
      },
      { q: "Do you take equity?", a: "No. We charge for the work, so your cap table stays yours." },
      {
        q: "Can you act as our technical co-founder?",
        a: "We can lead the technology while you hire one, and help you find the right person.",
      },
      {
        q: "Will investors trust a product we built?",
        a: "They trust a product that works, is owned by you and has a plan for an in-house team.",
      },
    ],
  },
  scaleups: {
    title: "Engineering capacity for scaleups",
    description:
      "Senior engineering capacity for scaleups. Ship roadmap priorities sooner with experienced engineers who join your team and raise the bar from day one.",
    hero: {
      lead: "Ship your roadmap now.",
      rest: "No hiring wait.",
      description:
        "Senior engineers who slot into your team, take ownership of a stream of work and leave your codebase better than they found it.",
    },
    problems: [
      {
        title: "The roadmap outgrew the team",
        body: "Important work waits while hiring catches up.",
      },
      {
        title: "Speed is hurting the codebase",
        body: "Shortcuts pile up and every release gets riskier.",
      },
      {
        title: "New products need a separate team",
        body: "Your core team cannot pause to explore a new idea.",
      },
    ],
    services: ["engineers", "rescue", "prototypes"],
    proof: [
      {
        value: "24 hours",
        caption: "From agreement to engineers onboarded in your team.",
      },
      {
        value: "10+",
        caption: "Years of experience, on teams from 1 to 200,000 people.",
      },
      { value: "1 month", caption: "Scale up or down with a month's notice." },
    ],
    plan: {
      slug: "embedded",
      note: "Senior engineers by the day, inside your team and your tools.",
    },
    faq: [
      {
        q: "How quickly can engineers start?",
        a: "We are onboarded within 24 hours of agreement, and the first change ships within hours of starting.",
      },
      { q: "Do you work in our process?", a: "Yes. We join your rituals, tools and code review." },
      {
        q: "Can you own a whole project?",
        a: "Yes. We can take a stream of work from start to finish and hand it back.",
      },
      {
        q: "How do you price it?",
        a: "By the day, from £1,000 per engineer, invoiced monthly.",
      },
    ],
  },
  enterprises: {
    title: "Product teams for enterprises",
    description:
      "Senior engineers and specialists for enterprise product teams. We build new products and prototypes at startup speed, inside your security requirements.",
    hero: {
      lead: "Startup speed.",
      rest: "Enterprise standards.",
      description:
        "Senior engineers and specialists who build new products and internal tools quickly, work within your security and procurement requirements, and hand over cleanly.",
    },
    problems: [
      {
        title: "New ideas move slowly",
        body: "Internal teams are committed to existing products and roadmaps.",
      },
      {
        title: "AI pilots stall",
        body: "Promising prototypes never make it past security review.",
      },
      {
        title: "Vendors leave a mess",
        body: "Large suppliers ship code nobody internally can maintain.",
      },
    ],
    services: ["prototypes", "mvp", "engineers"],
    proof: [
      {
        value: "4 weeks",
        caption: "To a working pilot your stakeholders can use.",
      },
      {
        value: "10+ years",
        caption: "Of senior engineering on every project. No juniors, no layers.",
      },
      {
        value: "100%",
        caption: "Documented and owned by your team at the end.",
      },
    ],
    plan: {
      slug: "build",
      note: "A fixed-price first phase to prove value before a larger commitment.",
    },
    faq: [
      {
        q: "Can you work through our procurement process?",
        a: "Yes. We are used to supplier onboarding, security questionnaires and contracts.",
      },
      {
        q: "Do you work on site?",
        a: "We are based in London and Leeds and visit as often as the work needs.",
      },
      { q: "Who owns the IP?", a: "You own everything built specifically for you." },
      {
        q: "Can you work with our internal teams?",
        a: "Yes. Most enterprise projects pair us with an internal owner from day one.",
      },
    ],
  },
};

/** Every audience: its catalog entry, its page content and the plan most of them start on. */
export const audiencePages = audiences.map((entry) => {
  const detail = details[entry.slug];
  return {
    ...entry,
    ...detail,
    hero: { ...detail.hero, secondary: processLink },
    plan: { ...lookup(plans, detail.plan.slug), note: detail.plan.note },
  };
});
