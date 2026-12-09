// Blog posts from the `blog` collection (src/content.config.ts), shared by the hub, the post pages
// and the feed.
import { getCollection, type CollectionEntry } from "astro:content";
import { sections } from "@/lib/catalog";

export type Post = CollectionEntry<"blog">;

/** Every post to build, newest first. Drafts are left out of production builds. */
export async function posts(): Promise<Post[]> {
  const entries = await getCollection("blog", ({ data }) => import.meta.env.DEV || !data.draft);
  return entries.toSorted((a, b) => b.data.publishedAt.getTime() - a.data.publishedAt.getTime());
}

/** A post's own page. */
export const postHref = (post: Post) => `${sections.blog.href}${post.id}/`;

const dateFormat = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

/** A date as the site prints it: "9 December 2026". */
export const formatDate = (date: Date) => dateFormat.format(date);

/** Words a reader takes in per minute, a common average for reading on screen. */
const wordsPerMinute = 230;

/**
 * Minutes to read a post, rounded up: every word of its Markdown, code included, without the syntax
 * (fences, table rules, heading and list markers, link addresses).
 */
export function readingMinutes(body = "") {
  const text = body
    .replace(/^```.*$/gm, "")
    .replace(/\]\([^)]*\)/g, "]")
    .replace(/[#*_`|>[\]-]+/g, " ");
  const words = text.split(/\s+/).filter((word) => /\w/.test(word)).length;
  return Math.max(1, Math.ceil(words / wordsPerMinute));
}

/** A date as a `<time datetime>` value: "2026-12-09". */
export const isoDate = (date: Date) => date.toISOString().slice(0, 10);
