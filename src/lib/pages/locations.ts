// Location pages (/locations/<slug>/), keyed by the slugs in `locations` from src/lib/catalog.ts.
import { locations, processLink, type LocationSlug } from "@/lib/catalog";
import type { PageCopy, Point, Question, Step } from "@/lib/content-types";

type LocationDetail = PageCopy & {
  points: Point[];
  steps: Step[];
  faq: Question[];
  /**
   * Words for the section headings: `why` is the first half of its heading, the others the second
   * half of theirs. `aside` is the note in the process section.
   */
  headings: {
    why: string;
    services: string;
    process: string;
    faq: string;
    aside: Point;
  };
  /** Adds a local ProfessionalService for the city to the page's structured data. London only, for now. */
  localBusiness?: boolean;
};

const details: Record<LocationSlug, LocationDetail> = {
  london: {
    localBusiness: true,
    title: "Software development company in London",
    description:
      "A London software consultancy. Senior engineers who meet you in person, work in your time zone and build products for London startups and scaleups.",
    hero: {
      lead: "Based in London.",
      rest: "A short trip away.",
      description:
        "We are based in London and work with founders and product teams across the city, meeting in person for the moments that matter and shipping every day in between.",
    },
    points: [
      {
        title: "We come to you",
        body: "Workshops, kick-offs and demos at your office or ours, whenever face to face helps.",
      },
      {
        title: "UK hours",
        body: "Same-day answers and live demos during your working day.",
      },
      {
        title: "Rooted in London tech",
        body: "We know the investors, hiring market and communities your team works in.",
      },
    ],
    steps: [
      {
        when: "Day 0",
        title: "Agree",
        body: "One call, a written plan and a price. A workshop in person if useful.",
      },
      { when: "Within 24 hours", title: "Onboarded", body: "Access, tools and a working setup." },
      {
        when: "Within hours",
        title: "In production",
        body: "The first change ships within hours, secure underneath and easy to use on top.",
      },
      {
        when: "Every day",
        title: "Ship",
        body: "Releases many times a day, and a demo every week in person or on video.",
      },
    ],
    faq: [
      {
        q: "Where are you based?",
        a: "In London and Leeds. We work from our own space and from clients' offices.",
      },
      {
        q: "Can you work on site?",
        a: "Yes, for workshops, kick-offs and as often as the project needs.",
      },
      {
        q: "Do you only work with London companies?",
        a: "No. London and Leeds are home, and we work with clients worldwide.",
      },
      {
        q: "Can you help us hire in London?",
        a: "Yes. We help design roles and interview engineers for your London team.",
      },
    ],
    headings: {
      why: "Why a London team.",
      services: "For London teams.",
      process: "In person and in your hours.",
      faq: "About working in London.",
      aside: {
        title: "Working remotely too.",
        body: "Most of our week is remote. We meet in person for the moments that matter.",
      },
    },
  },
  leeds: {
    title: "Software development company for Leeds",
    description:
      "Senior software engineers for Leeds startups and scaleups. UK hours, on site in Leeds when it helps, and products built at AI speed, shipped every day.",
    hero: {
      lead: "Building for Leeds.",
      rest: "On site when it helps.",
      description:
        "We work with founders and product teams in Leeds and across Yorkshire, keeping to UK hours and coming up for the workshops and demos that are better in person.",
    },
    points: [
      {
        title: "Here in Leeds",
        body: "We work in Leeds as well as London, so a workshop or demo at your office is easy to arrange.",
      },
      {
        title: "UK hours",
        body: "Same-day answers and live demos during your working day.",
      },
      {
        title: "Close to the north's tech scene",
        body: "Leeds has one of the largest digital sectors outside London, and we help you hire into it.",
      },
    ],
    steps: [
      {
        when: "Day 0",
        title: "Agree",
        body: "One call, a written plan and a price. A workshop in Leeds if useful.",
      },
      { when: "Within 24 hours", title: "Onboarded", body: "Access, tools and a working setup." },
      {
        when: "Within hours",
        title: "In production",
        body: "The first change ships within hours, secure underneath and easy to use on top.",
      },
      {
        when: "Every day",
        title: "Ship",
        body: "Releases many times a day, and a demo every week on site or on video.",
      },
    ],
    faq: [
      {
        q: "Are you based in Leeds?",
        a: "Yes. We work from Leeds and London, and on site with your team whenever the project needs it.",
      },
      {
        q: "How often can you be on site?",
        a: "As often as the project needs. Most teams want us there for kick-off and key demos.",
      },
      {
        q: "Do you only work with Leeds companies?",
        a: "No. We work with teams across Yorkshire and the north, and with clients worldwide.",
      },
      {
        q: "Can you help us hire in Leeds?",
        a: "Yes. We help design roles and interview engineers for your Leeds team.",
      },
    ],
    headings: {
      why: "Why us for Leeds.",
      services: "For Leeds teams.",
      process: "In your hours, on site when it helps.",
      faq: "About working with Leeds teams.",
      aside: {
        title: "Leeds and London.",
        body: "We split our time between the two, a direct train apart, so visits fit around the project rather than the other way round.",
      },
    },
  },
  remote: {
    title: "Remote software development team",
    description:
      "A remote software development team that works anywhere. Clear async updates, live weekly demos and overlap with your hours, wherever you are based.",
    hero: {
      lead: "Remote by default.",
      rest: "Shipping every day.",
      description:
        "Most of our clients never need to meet us in person. Clear written updates, live weekly demos and a few overlapping hours keep everything moving.",
    },
    points: [
      {
        title: "Written by default",
        body: "Daily notes, clear decisions and nothing lost in a call.",
      },
      {
        title: "Hours that match",
        body: "We agree a daily overlap with your team, from the US to Asia.",
      },
      {
        title: "Live every week",
        body: "A video demo every week, recorded for anyone who missed it.",
      },
    ],
    steps: [
      { when: "Day 0", title: "Agree", body: "One video call, a written plan and a price." },
      {
        when: "Within 24 hours",
        title: "Onboarded",
        body: "Shared tools, access and a working setup.",
      },
      {
        when: "Within hours",
        title: "In production",
        body: "The first change ships within hours, secure underneath and easy to use on top.",
      },
      {
        when: "Every day",
        title: "Ship",
        body: "Releases many times a day, and a live video demo with a written summary every week.",
      },
    ],
    faq: [
      {
        q: "Which time zones do you cover?",
        a: "We are based in the UK and agree an overlap with every client.",
      },
      { q: "Which tools do you use?", a: "Yours, usually. Otherwise GitHub, Linear and Slack." },
      {
        q: "Do you ever meet in person?",
        a: "When it helps, yes. Many remote clients meet us once at kick-off.",
      },
      {
        q: "How do we see progress?",
        a: "A live demo every week and a short written update every day.",
      },
    ],
    headings: {
      why: "How remote works.",
      services: "For teams anywhere.",
      process: "Across time zones.",
      faq: "About working remotely.",
      aside: {
        title: "Based in London and Leeds.",
        body: "When a project needs it, we are a short flight or train from most of Europe.",
      },
    },
  },
};

/** Every location: its catalog entry and its page content. */
export const locationPages = locations.map((entry) => {
  const detail = details[entry.slug];
  return {
    ...entry,
    ...detail,
    hero: { ...detail.hero, secondary: processLink },
  };
});
