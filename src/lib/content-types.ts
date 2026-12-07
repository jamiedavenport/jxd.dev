// Shapes shared by the page copy in src/lib/home.ts and src/lib/pages/.
import type { ImageMetadata } from "astro";
import type { Link } from "@/lib/catalog";
import type { DrawingName } from "@/lib/isometric";
import type { Photo } from "@/lib/photos";

/** A heading in two sentences: `lead`, then `rest`, in one colour. Page titles print one per line. */
export type Heading = { lead: string; rest?: string };

/**
 * A page's opening block (PageHero): a heading, a description and its calls to action. `primary`
 * defaults to Book a call; `false` leaves it out.
 */
export type Hero = Heading & { description?: string; primary?: Link | false; secondary?: Link };

/** What every page needs: its title and meta description, and its opening block. */
export type PageCopy = {
  /** Page title, without the site name. */
  title: string;
  /** Meta description, 120 to 160 characters. */
  description: string;
  hero: Hero;
};

/** The collage panel beside a page's hero: a drawing over an optional duotone photo. */
export type HeroArt = { drawing?: DrawingName; photo?: Photo };

/** A short titled point, such as a value, a reason or an included item. */
export type Point = { title: string; body: string };

/** A step in a process, with when it happens. */
export type Step = Point & { when: string };

/** A headline number and what it means. */
export type Stat = { value: string; caption: string };

/** A labelled fact, such as "Based in" and a place. With `href`, the value is a link. */
export type Fact = { label: string; value: string; href?: string };

export type Question = { q: string; a: string };

/** A client's words, with who said them. `photo` is a square portrait from src/assets/people. */
export type Quote = { text: string; name: string; role: string; photo?: ImageMetadata };
