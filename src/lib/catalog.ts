// The site map in one place: every section's address, and every page group's slugs, names and
// one-line summaries. Menus, the footer, breadcrumbs, hub pages and page templates all read from
// here, so a page is renamed or added once.
import type { Hue } from "@/lib/hues";
import type { IconName } from "@/lib/icons";
import type { DrawingName } from "@/lib/isometric";
import { photos, type Photo } from "@/lib/photos";
import { plans } from "@/lib/plans";

/** A link in a menu, the footer or a breadcrumb trail. */
export type Link = { label: string; href: string };

/**
 * The site's sections: each one's address, its name in breadcrumbs, and the hue its own page prints
 * in. Menus and the footer sometimes use a longer or shorter name for the same page.
 */
export const sections = {
  services: { label: "Services", href: "/services/", hue: "red" },
  audiences: { label: "Who we help", href: "/for/", hue: "red" },
  locations: { label: "Locations", href: "/locations/", hue: "red" },
  tools: { label: "Open source tools", href: "/tools/", hue: "green" },
  stack: { label: "Our stack", href: "/stack/", hue: "purple" },
  studio: { label: "Open studio", href: "/studio/", hue: "pink" },
  blog: { label: "Blog", href: "/blog/", hue: "blue" },
  process: { label: "How we work", href: "/process/", hue: "red" },
  pricing: { label: "Pricing", href: "/pricing/", hue: "red" },
  contact: { label: "Contact", href: "/contact/", hue: "red" },
} as const satisfies Record<string, Link & { hue: Hue }>;

export type Section = keyof typeof sections;

/** Every link to the process page reads the same (design/copy.md). */
export const processLink: Link = { href: sections.process.href, label: "See how we work" };

/** A section's own link, with its breadcrumb name. */
const linkTo = (section: Section): Link => ({
  label: sections[section].label,
  href: sections[section].href,
});

export type Entry = {
  slug: string;
  name: string;
  summary: string;
  drawing: DrawingName;
  hue: Hue;
  /** Shown beside the entry in the header menus. */
  icon?: IconName;
  /** Placeholder photo for the page hero collage. */
  photo?: Photo;
  /** The entry's own page. */
  href: string;
};

type EntryData = Omit<Entry, "href">;

/** A section's entries, each given its page's address under the section. */
const entriesOf = <T extends EntryData>(section: Section, entries: readonly T[]) =>
  entries.map((entry) => ({ ...entry, href: `${sections[section].href}${entry.slug}/` }));

export const services = entriesOf("services", [
  {
    slug: "mvp",
    name: "MVP development",
    summary: "From idea to a live product, in weeks.",
    drawing: "launch",
    hue: "red",
    icon: "rocket",
    photo: photos.laptop,
  },
  {
    slug: "prototypes",
    name: "Prototype to production",
    summary: "AI-built prototypes, made production ready.",
    drawing: "promote",
    hue: "blue",
    icon: "flask",
    photo: photos.components,
  },
  {
    slug: "rescue",
    name: "Project rescue",
    summary: "Stalled or fragile code, shipping again.",
    drawing: "repair",
    hue: "green",
    icon: "lifeBuoy",
    photo: photos.crossing,
  },
  {
    slug: "engineers",
    name: "Embedded engineers",
    summary: "Senior engineers who raise your team's pace.",
    drawing: "team",
    hue: "pink",
    icon: "puzzle",
    photo: photos.meeting,
  },
  {
    slug: "marketing",
    name: "Marketing websites",
    summary: "Fast sites that turn visitors into leads.",
    drawing: "page",
    hue: "purple",
    icon: "website",
    photo: photos.desk,
  },
] as const satisfies readonly EntryData[]);

export const audiences = entriesOf("audiences", [
  {
    slug: "startups",
    name: "Startups",
    summary: "Your founding engineering team, from day one.",
    drawing: "seed",
    hue: "red",
    icon: "stackOne",
    photo: photos.laptop,
  },
  {
    slug: "scaleups",
    name: "Scaleups",
    summary: "More senior capacity, without the hiring lag.",
    drawing: "stairs",
    hue: "blue",
    icon: "stackTwo",
    photo: photos.meeting,
  },
  {
    slug: "enterprises",
    name: "Enterprises",
    summary: "A fast, senior team for new products.",
    drawing: "tower",
    hue: "green",
    icon: "stackThree",
    photo: photos.flatLay,
  },
] as const satisfies readonly EntryData[]);

export const locations = entriesOf("locations", [
  {
    slug: "london",
    name: "London",
    summary: "Based here, and in your office when it helps.",
    drawing: "bridge",
    hue: "pink",
    icon: "clockTower",
    photo: photos.crossing,
  },
  {
    slug: "leeds",
    name: "Leeds",
    summary: "Based here too, and on site when it helps.",
    drawing: "rail",
    hue: "green",
    icon: "yorkshireRose",
    photo: photos.laptop,
  },
  {
    slug: "remote",
    name: "Remote",
    summary: "Anywhere, shipping to production every day.",
    drawing: "network",
    hue: "red",
    icon: "globe",
    photo: photos.desk,
  },
] as const satisfies readonly EntryData[]);

export const tools = entriesOf("tools", [
  {
    slug: "policystack",
    name: "PolicyStack",
    summary: "Open privacy infrastructure: policies and consent from one typed config.",
    drawing: "policy",
    hue: "red",
    photo: photos.components,
  },
  {
    slug: "capd",
    name: "Capd",
    summary: "A private, native Mac app to save anything and find it in seconds.",
    drawing: "capture",
    hue: "blue",
    photo: photos.desk,
  },
  {
    slug: "arxivv",
    name: "arXivv",
    summary: "The missing data layer for arXiv papers, built for AI and agents.",
    drawing: "papers",
    hue: "green",
    photo: photos.notebook,
  },
  {
    slug: "companies-house",
    name: "Companies House SDK",
    summary: "A fully typed TypeScript SDK for the Companies House API.",
    drawing: "cabinet",
    hue: "pink",
    photo: photos.notebook,
  },
  {
    slug: "orca-hcl",
    name: "HCL for Orca",
    summary: "Terraform and OpenTofu highlighting for the Orca editor.",
    drawing: "declared",
    hue: "purple",
    photo: photos.laptop,
  },
] as const satisfies readonly EntryData[]);

export const stack = entriesOf("stack", [
  {
    slug: "rust",
    name: "Rust",
    summary: "Servers, tools and shared cores that are fast and safe by design.",
    drawing: "crates",
    hue: "red",
    photo: photos.components,
  },
  {
    slug: "swift",
    name: "Swift",
    summary: "Native iPhone, iPad and Mac apps in Swift and SwiftUI.",
    drawing: "devices",
    hue: "blue",
    photo: photos.desk,
  },
  {
    slug: "claude",
    name: "Claude",
    summary: "AI features on Anthropic's Claude that do real work.",
    drawing: "chat",
    hue: "green",
    photo: photos.notebook,
  },
  {
    slug: "mcp",
    name: "MCP",
    summary: "Model Context Protocol servers that open your product to AI agents.",
    drawing: "hub",
    hue: "pink",
    photo: photos.laptop,
  },
  {
    slug: "laravel",
    name: "Laravel",
    summary: "Laravel Rust for performance and type safety, and fluent in Laravel PHP.",
    drawing: "corner",
    hue: "purple",
    photo: photos.meeting,
  },
  {
    slug: "cloudflare",
    name: "Cloudflare",
    summary: "Workers, Durable Objects and R2, close to every user.",
    drawing: "edge",
    hue: "red",
    photo: photos.crossing,
  },
  {
    slug: "typescript",
    name: "TypeScript",
    summary: "One typed language from the database to the browser.",
    drawing: "nested",
    hue: "blue",
    photo: photos.components,
  },
  {
    slug: "react",
    name: "React",
    summary: "Fast, accessible interfaces built from a shared component system.",
    drawing: "tree",
    hue: "green",
    photo: photos.desk,
  },
  {
    slug: "astro",
    name: "Astro",
    summary: "Marketing sites that load instantly and rank well.",
    drawing: "islands",
    hue: "pink",
    photo: photos.laptop,
  },
] as const satisfies readonly EntryData[]);

// Open studio: the pages that show how JXD works, starting with the design system this site runs on.
export const studio = entriesOf("studio", [
  {
    slug: "tokens",
    name: "Design tokens",
    summary: "Every colour, type role, spacing step and surface on this site, read from the code.",
    drawing: "slabs",
    hue: "pink",
  },
  {
    slug: "components",
    name: "Components",
    summary: "Every component and layout, rendered live, with its props and where it is used.",
    drawing: "stack",
    hue: "purple",
  },
  {
    slug: "icons",
    name: "Icons",
    summary: "Our icon set, the rules it follows, and the icons we draw ourselves.",
    drawing: "tiles",
    hue: "red",
  },
  {
    slug: "graphics",
    name: "Graphics",
    summary: "Every drawing, print treatment, photo and card on this site, rendered live.",
    drawing: "portrait",
    hue: "blue",
  },
] as const satisfies readonly EntryData[]);

export type ServiceSlug = (typeof services)[number]["slug"];
export type AudienceSlug = (typeof audiences)[number]["slug"];
export type LocationSlug = (typeof locations)[number]["slug"];
export type StackSlug = (typeof stack)[number]["slug"];
export type StudioSlug = (typeof studio)[number]["slug"];
export type ToolSlug = (typeof tools)[number]["slug"];

/** The entry with `slug`. Throws, so a missing entry fails the build instead of dropping a card. */
export function lookup<T extends { slug: string }>(entries: readonly T[], slug: T["slug"]): T {
  const entry = entries.find((item) => item.slug === slug);
  if (!entry) {
    throw new Error(`No entry "${slug}"`);
  }
  return entry;
}

/** The entries for `slugs`, in the order given. */
export const pick = <T extends { slug: string }>(
  entries: readonly T[],
  slugs: readonly T["slug"][],
) => slugs.map((slug) => lookup(entries, slug));

/** Every entry but `slug`, such as the other services on a service's page. */
export const except = <T extends { slug: string }>(entries: readonly T[], slug: T["slug"]) =>
  entries.filter((entry) => entry.slug !== slug);

/** getStaticPaths for a section's `[slug]` route: one page per entry, passed as the `page` prop. */
export const pathsFor = <T extends { slug: string }>(pages: readonly T[]) =>
  pages.map((page) => ({ params: { slug: page.slug }, props: { page } }));

/** A breadcrumb trail below Home: the section, then the page's own entry when it has one. */
export function trail(section: Section, page?: { name: string; href: string }): Link[] {
  return page ? [linkTo(section), { label: page.name, href: page.href }] : [linkTo(section)];
}

type MenuItem = Link & { description: string; hue: Hue; icon: IconName };
/** A header entry: a menu of items, or a plain link when it has none. */
type Menu = Link & { items?: MenuItem[] };

/** Menu items for entries that carry their own icon. */
const itemsFor = (entries: readonly (Entry & { icon: IconName })[]): MenuItem[] =>
  entries.map((entry) => ({
    href: entry.href,
    label: entry.name,
    description: entry.summary,
    hue: entry.hue,
    icon: entry.icon,
  }));

export const menus: Menu[] = [
  { ...linkTo("services"), items: itemsFor(services) },
  { ...linkTo("audiences"), items: itemsFor(audiences) },
  { ...linkTo("locations"), items: itemsFor(locations) },
  {
    label: "Resources",
    href: sections.tools.href,
    items: [
      {
        ...linkTo("tools"),
        description: "The tools we build and maintain in public.",
        hue: sections.tools.hue,
        icon: "wrench",
      },
      {
        ...linkTo("stack"),
        description: "The technologies we know best, and why.",
        hue: sections.stack.hue,
        icon: "layers",
      },
      {
        ...linkTo("studio"),
        description: "Our design system, built in the open.",
        hue: sections.studio.hue,
        icon: "compass",
      },
      {
        ...linkTo("blog"),
        description: "What we learn building with AI agents.",
        hue: sections.blog.hue,
        icon: "notebook",
      },
    ],
  },
  {
    ...linkTo("pricing"),
    items: plans.map((plan) => ({
      href: `${sections.pricing.href}#${plan.slug}`,
      label: plan.name,
      description: `${plan.price} ${plan.unit}, ${plan.terms}.`,
      hue: plan.hue,
      icon: plan.icon,
    })),
  },
];

/** Links only the phone menu shows, after the menus. The desktop bar has no How we work or Contact link. */
export const phoneLinks: Link[] = [linkTo("process"), linkTo("contact")];

const entryLinks = (entries: readonly Entry[]): Link[] =>
  entries.map((entry) => ({ href: entry.href, label: entry.name }));

export const footerColumns: { title: string; links: Link[] }[] = [
  {
    title: sections.services.label,
    links: [...entryLinks(services), { href: sections.services.href, label: "All services" }],
  },
  {
    title: sections.audiences.label,
    links: [...entryLinks(audiences), { href: sections.audiences.href, label: "Everyone we help" }],
  },
  {
    title: sections.locations.label,
    links: [...entryLinks(locations), { href: sections.locations.href, label: "All locations" }],
  },
  {
    title: "Company",
    links: (["process", "pricing", "contact"] as const).map(linkTo),
  },
  {
    title: "Resources",
    links: (["tools", "stack", "studio", "blog"] as const).map(linkTo),
  },
];

export const legalLinks: Link[] = [
  { href: "/privacy/", label: "Privacy" },
  { href: "/cookies/", label: "Cookies" },
  { href: "/terms/", label: "Terms" },
  { href: "/accessibility/", label: "Accessibility" },
];
