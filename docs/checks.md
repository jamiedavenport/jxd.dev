# Checks

What each check in `bun run verify` and CI catches, and how to run the browser tests.

## Token check

`bun run tokens` reads the scale from `src/lib/scale.ts` and the durations from `src/styles/global.css`. A deliberate exception needs an `off-scale:` comment with its reason on the line or the line above.

## Link check

`bun run links` checks every internal `href`, `src` and `srcset`, social image and JSON-LD URL, following `public/_redirects`. It also fails on the cases below.

External links are not checked. `http://jxd.dev` links count as internal and are flagged for using http.

- A canonical link, `og:url` or JSON-LD URL redirects.
- An id appears twice on a page.
- A sitemap URL is not an indexable page, or an indexable page is missing from the sitemap.
- A `_redirects` rule hides a built page or file, or points at something that does not exist.

## Copy check

`bun run copy` reads the visible text of every built page (not code, scripts, styles or attribute values) and fails on the cases below.

- An em or en dash. PolicyStack's generated text on `/privacy/` and `/cookies/` is exempt.
- A word banned in REBRAND.md section 4: AI hype, agency cliches and discount words.
- A retired claim such as "team hiring". The lists sit at the top of `scripts/check-copy.ts`.
- A Cal.com link other than `site.bookingURL`, or any reference to `jamiedavenport.me`.
- An indexable page whose meta description is missing, outside 120 to 160 characters, or shared with another page.

## Browser tests

```sh
bunx playwright install chromium
bun run test:e2e
bunx playwright show-report
```

Install the browser once, run the tests, and open the last report, as above. They serve the build on port 4400 with `scripts/serve.ts`, which follows the same redirect, trailing slash and 404 rules as Cloudflare.

Set `E2E_PORT` to serve on another port. Every test blocks OpenPanel and answers Borough's route itself, through `tests/support/fixtures.ts`. The tests cover the items below.

- The header menus: mouse, touch, keyboard and reduced motion.
- The phone menu, and no horizontal scroll at 375px on every sitemap page.
- Menu descriptions at exactly two lines.
- Page titles at two sentences of 24 characters or fewer, two lines at every width.
- The skip link, the contact page links, and the weight of the custom icons against Lucide.
- Tool pages: no star count under 5, the highlighted example and the copy button.
- The 404 page and `_redirects` statuses.
- Borough: a page view as `jxd/web`, contact clicks by channel and outbound links by host.
