# Blog

How the blog lists its posts on `/blog/` and the homepage, and how we chose that layout.

## Post lists

```astro
<PostList posts={latest} />
```

[PostList](../src/components/blog/PostList.astro) is the only post list. `/blog/` passes every post, and the homepage passes the three newest.

- Each post is a line with its date and reading time, the title as a subheading, then its description.
- One column, at most `max-w-3xl`, with posts separated by space and no images.
- The whole post is the link, and the title fades on hover.

## How we chose it

The layout came from five prototypes, each shown in both places. Stacked won for now, and these were rejected, with what each one cost:

- Cards: a panel card per post. Every post is blue, so the cards looked alike and took a lot of space.
- Feature: the newest post large, the rest as title rows. It made the homepage section tall.
- Index: one line per post with no description. Readers had only the title to go on.
- Swatch: two columns of tiles with the author's photo. The same photo repeated on every tile.
