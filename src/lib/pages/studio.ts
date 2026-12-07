// The Open studio pages under /studio/: the title, meta description and opening block of each.
// The hero panel prints the page's catalog drawing over a photo, like every other inner page.
import { lookup, studio, type StudioSlug } from "@/lib/catalog";
import type { HeroArt, PageCopy } from "@/lib/content-types";
import { photos } from "@/lib/photos";

type StudioPage = PageCopy & HeroArt;

const copy = {
  tokens: {
    title: "Design tokens",
    description:
      "Every colour, ink, type role, spacing step, breakpoint and surface on jxd.dev, read straight from the code of the JXD design system.",
    hero: {
      lead: "Design tokens.",
      rest: "Every value we use.",
      description:
        "The colours, type, spacing and surfaces this site is built from, read from the code when the site builds. Change a token and this page follows.",
      primary: false,
    },
    photo: photos.flatLay,
  },
  components: {
    title: "Components",
    description:
      "The components jxd.dev is built from, live. Try every variant, size and state, then see the props and where each one is used.",
    hero: {
      lead: "Components.",
      rest: "Each one from the code.",
      description:
        "The building blocks of this site, live. Flip the controls and watch them change.",
      primary: false,
    },
    photo: photos.components,
  },
  icons: {
    title: "Icons",
    description:
      "The icon set on jxd.dev, its rules and the icons drawn for JXD on a keyline grid, with a live check against the Lucide set.",
    hero: {
      lead: "Icons.",
      rest: "Lucide, and our own.",
      description:
        "Every icon on the site, the rules they follow, and the icons we draw ourselves where Lucide has nothing that fits.",
      primary: false,
    },
    photo: photos.notebook,
  },
  graphics: {
    title: "Graphics",
    description:
      "Every graphic on jxd.dev, rendered live: the isometric drawings, the five riso inks, print treatments, photos, the skyline and share cards.",
    hero: {
      lead: "Graphics.",
      rest: "Printed like a riso.",
      description:
        "Every graphic on the site, drawn in code and printed like a risograph. Nothing here is an image file except the photos, so what you see is what the pages render.",
      primary: false,
    },
    photo: photos.desk,
  },
} satisfies Record<StudioSlug, StudioPage>;

/** A studio page's copy merged with its catalog entry: name, href, hue and drawing. */
export const studioPage = (slug: StudioSlug) => ({ ...lookup(studio, slug), ...copy[slug] });

// Short names for the tabs on the breadcrumbs row.
const tabNames: Record<StudioSlug, string> = {
  tokens: "Tokens",
  components: "Components",
  icons: "Icons",
  graphics: "Graphics",
};

/** The tabs between the studio pages, with the current one marked. */
export const studioTabs = (current: StudioSlug) => ({
  label: "Open studio pages",
  items: studio.map((entry) => ({
    label: tabNames[entry.slug],
    href: entry.href,
    current: entry.slug === current,
  })),
});
