# Copy

How copy on jxd.dev reads: voice, banned words, calls to action, titles, numbers, punctuation and meta descriptions. `bun run copy` checks the build.

## Voice

The voice and the banned words are decided in REBRAND.md section 4. Write as "we", in short, plain sentences with a bold, direct tone.

## Banned words

Never use AI hype words ("revolutionary", "cutting-edge", "leverage", "10x"), agency cliches ("passionate", "end-to-end", "world-class") or discount words ("cheap", "affordable", "budget").

The full list is in [scripts/check-copy.ts](../scripts/check-copy.ts); technical terms such as "performance budgets" are allowed.

## Calls to action

The main call to action is always "Book a call" to `site.bookingURL`. A link to the process page reads "See how we work": use `processLink` from [src/lib/catalog.ts](../src/lib/catalog.ts).

## Titles and headings

Page titles: two sentences, one per line, each 24 characters or fewer and ending in a full stop, question mark or exclamation mark. Section headings: `lead` and `rest`, read as one sentence.

## Numbers and ranges

Write numbers and ranges the same way on every page. Ranges are "X to Y", and there are no em or en dashes anywhere, including ranges.

- Numbers: "10+ years", teams of "1 to 200,000" people ("1 to 200k" only on the homepage proof panel).
- Prices as "£20,000" in copy, and "30-minute call".
- Ranges: "6 to 10 weeks", "£20,000 to £60,000".

## Promises and places

The start promise and the places we name read the same everywhere.

- The start promise is "onboarded within 24 hours of agreement", with the first change in production within hours.
- Name places as "London and Leeds, working worldwide" (`site.location`).

## Punctuation and meta descriptions

Punctuation stays plain, and every page has its own meta description.

- Straight apostrophes and quotes in copy (`it's`, not `it’s`). Blog posts keep them too: smartypants is off.
- Backticks mark code in a description, as in "we built `md`". `CodeText` prints the span as inline code.
- Meta descriptions are 120 to 160 characters and unique to the page.
