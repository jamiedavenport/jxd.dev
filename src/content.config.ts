// Content collections. Blog posts are MDX files in src/content/blog: `<slug>.mdx`, or
// `<slug>/index.mdx` to keep a post's images beside it. The schema holds the site's copy rules, so a
// post that breaks one fails the build with its file name (design/copy.md).
import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";
import { drawings, type DrawingName } from "./lib/isometric";

/** One sentence of a page title: 24 characters or fewer, ending in a full stop, ? or !. */
const titleSentence = z
  .string()
  .trim()
  .max(24)
  .regex(/[.?!]$/, "ends in a full stop, question mark or exclamation mark");

const blog = defineCollection({
  loader: glob({
    base: "./src/content/blog",
    pattern: "**/[^_]*.mdx",
    generateId: ({ entry }) => entry.replace(/\.mdx$/, "").replace(/\/index$/, ""),
  }),
  schema: z
    .object({
      /** The document title and breadcrumb, without the site name. */
      title: z.string().trim().min(1),
      /** The meta description, and the lede under the post's title. */
      description: z.string().trim().min(120).max(160),
      /** The two sentences of the page title, one per line. */
      lead: titleSentence,
      rest: titleSentence,
      publishedAt: z.coerce.date(),
      updatedAt: z.coerce.date().optional(),
      /** Drafts build in `astro dev` only. */
      draft: z.boolean().default(false),
      /** The drawing on the hero panel and the share card. */
      drawing: z.custom<DrawingName>(
        (value) => typeof value === "string" && Object.hasOwn(drawings, value),
        "a drawing in src/lib/isometric.ts",
      ),
    })
    .refine((post) => !post.updatedAt || post.updatedAt >= post.publishedAt, {
      message: "updatedAt must not be earlier than publishedAt",
      path: ["updatedAt"],
    }),
});

export const collections = { blog };
