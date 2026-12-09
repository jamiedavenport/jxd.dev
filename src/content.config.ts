// Content collections. Blog posts are MDX files in src/content/blog: `<slug>.mdx`, or
// `<slug>/index.mdx` to keep a post's images beside it. The schema holds the site's copy rules, so a
// post that breaks one fails the build with its file name (design/copy.md).
import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";
import { plainText } from "./lib/inline-code";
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
      /**
       * The lede under the post's title, and without its backticks, the meta description: 120 to
       * 160 characters. `md` in backticks prints as inline code.
       */
      description: z
        .string()
        .trim()
        .refine((text) => plainText(text).length >= 120 && plainText(text).length <= 160, {
          message: "is 120 to 160 characters, not counting backticks",
        }),
      /** The two sentences of the page title, one per line. */
      lead: titleSentence,
      rest: titleSentence,
      publishedAt: z.coerce.date(),
      updatedAt: z.coerce.date().optional(),
      /** Drafts build in `astro dev` only. */
      draft: z.boolean().default(false),
      /** The closing call to action in the post's own words. The homepage's when left out. */
      contact: z
        .object({
          lead: z.string().trim().min(1),
          rest: z.string().trim().optional(),
          body: z.string().trim().optional(),
        })
        .optional(),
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
