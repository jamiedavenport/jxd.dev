// The pricing plans, shared by the pricing section, the pricing page and the Pricing menu.
import type { Hue } from "@/lib/hues";
import type { IconName } from "@/lib/icons";

export type Plan = {
  /** Anchor on /pricing/ and the homepage, so menus can link straight to a plan. */
  slug: string;
  name: string;
  price: string;
  unit: string;
  summary: string;
  /** How the price is charged, after the price in the Pricing menu. */
  terms: string;
  includes: string[];
  featured: boolean;
  /** Shown beside the plan in the Pricing menu. */
  icon: IconName;
  hue: Hue;
};

export const plans = [
  {
    slug: "build",
    name: "Product build",
    price: "From £20,000",
    unit: "per project",
    terms: "fixed price",
    summary: "A complete product, designed, built and launched by senior engineers.",
    includes: [
      "Design and engineering",
      "Releases every day, demos every week",
      "Launch and handover",
    ],
    featured: true,
    icon: "package",
    hue: "blue",
  },
  {
    slug: "embedded",
    name: "Embedded engineers",
    price: "From £1,000",
    unit: "per engineer per day",
    terms: "billed monthly",
    summary: "Senior engineers who join your team for as long as you need them.",
    includes: ["Works in your tools and rituals", "Flexible commitment", "Help hiring your team"],
    featured: false,
    icon: "handshake",
    hue: "green",
  },
] as const satisfies readonly Plan[];

export type PlanSlug = (typeof plans)[number]["slug"];

/** The plan a page recommends (PlanCallout), with a note on why it fits or what its price covers. */
export type PlanPick = { slug: PlanSlug; note: string };
