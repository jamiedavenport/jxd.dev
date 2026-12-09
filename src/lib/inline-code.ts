// Copy outside Markdown can mark code with backticks, as in "we built `md`". CodeText renders the
// spans as inline code; plainText drops the backticks for metadata, feeds and length checks. Plain
// TypeScript with no path aliases, so src/content.config.ts can load it too.

/** The text split into runs, each marked as code or not. */
export const codeSpans = (text: string) =>
  text.split("`").map((value, i) => ({ value, code: i % 2 === 1 }));

/** The text with its backticks removed. */
export const plainText = (text: string) => text.replaceAll("`", "");
