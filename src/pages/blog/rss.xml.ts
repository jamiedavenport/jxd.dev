// The blog's RSS feed, newest post first. Layout.astro links it from every page.
import rss from "@astrojs/rss";
import type { APIContext } from "astro";
import { postHref, posts } from "@/lib/blog";
import { sections } from "@/lib/catalog";
import { plainText } from "@/lib/inline-code";
import { hubs } from "@/lib/pages/hubs";
import { site } from "@/lib/site";

export async function GET(context: APIContext) {
  return rss({
    title: `${site.name} blog`,
    description: hubs.blog.description,
    // The channel links to the blog; each post's link resolves against it.
    site: new URL(sections.blog.href, context.site ?? site.url).href,
    items: (await posts()).map((post) => ({
      title: post.data.title,
      description: plainText(post.data.description),
      pubDate: post.data.publishedAt,
      link: postHref(post),
    })),
    customData: "<language>en-gb</language>",
  });
}
