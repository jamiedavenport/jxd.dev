// Hub pages: the title, meta description, opening block and hero panel of each section's index page.
import { processLink, sections, type Section } from "@/lib/catalog";
import type { HeroArt, PageCopy } from "@/lib/content-types";
import { photos } from "@/lib/photos";

type Hub = PageCopy & HeroArt;

export const hubs = {
  services: {
    title: "Software development services for startups",
    description:
      "MVP development, prototype to production, project rescue, embedded engineers and marketing websites, from senior engineers in London and Leeds.",
    hero: {
      lead: "Services.",
      rest: "Five ways to start.",
      description:
        "Whether you are starting from an idea, a prototype or a project in trouble, senior engineers and specialists pick it up and ship to production every day.",
      secondary: { href: sections.pricing.href, label: "See pricing" },
    },
  },
  audiences: {
    title: "Who we help",
    description:
      "JXD builds software for funded startups, growing scaleups and enterprise product teams in London, Leeds and remotely, with senior engineers.",
    hero: {
      lead: "Who we help.",
      rest: "Founders and teams.",
      description:
        "Every client gets the same senior engineers and the same pace: releases every day and a demo every week. What changes is where we start and how we hand over.",
      secondary: { href: sections.services.href, label: "See services" },
    },
  },
  locations: {
    title: "Locations",
    description:
      "JXD is a London software consultancy working with clients worldwide. Meet us in person in London or Leeds, or work with us remotely from anywhere you are.",
    hero: {
      lead: "Locations.",
      rest: "London and Leeds.",
      description:
        "Meet us in person in London or Leeds, or work with us remotely from anywhere. We ship every day either way.",
      secondary: processLink,
    },
  },
  stack: {
    title: "Our stack",
    description:
      "The technologies JXD builds with: Rust, Swift, Laravel, TypeScript, React and Astro, with Claude and MCP for AI and Cloudflare for hosting.",
    hero: {
      lead: "Our stack.",
      rest: "Fast, typed, native.",
      description:
        "Nine technologies we know deeply, picked for speed, type safety and native quality, and all of them easy to hire for when your team takes over.",
      secondary: { href: sections.services.href, label: "See services" },
    },
  },
  tools: {
    title: "Open source tools",
    description:
      "Open source tools built and maintained by JXD: PolicyStack for privacy and consent, the Capd Mac app, arXivv for AI and the Companies House SDK.",
    hero: {
      lead: "Open source tools.",
      rest: "Built for us, shared.",
      description:
        "We build tools in our own time and release them in the open. They are the clearest proof of how we work.",
      primary: false,
      secondary: { href: sections.contact.href, label: "Hire the team behind them" },
    },
    drawing: "stack",
    photo: photos.components,
  },
  studio: {
    title: "Open studio",
    description:
      "How JXD works, in the open: the design tokens, components, icons and graphics this site runs on, read straight from the code.",
    hero: {
      lead: "Open studio.",
      rest: "Our work, in the open.",
      description:
        "The design system this site runs on, published as we build it. Every token, component, icon and graphic is read straight from the code, so what you see here is what ships.",
      secondary: processLink,
    },
    drawing: "stack",
    photo: photos.components,
  },
  blog: {
    title: "Blog",
    description:
      "Notes from JXD on building software with AI agents: the tools we make for it, what works, what does not, and the code and reasoning behind each one.",
    hero: {
      lead: "Our blog.",
      rest: "Notes from the work.",
      description:
        "What we learn building software with AI agents, written up with the code and the reasoning, so your team can use it too.",
      primary: false,
      secondary: { href: `${sections.blog.href}rss.xml`, label: "Follow by RSS" },
    },
    drawing: "papers",
    photo: photos.notebook,
  },
} satisfies Partial<Record<Section, Hub>>;
