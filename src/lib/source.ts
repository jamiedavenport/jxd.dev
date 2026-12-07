// The site's own source, read at build time by the design system pages so they can show what the
// code really does. Nothing here ships to the browser.

const raw = import.meta.glob<string>(["/src/**/*.{astro,ts,tsx}"], {
  query: "?raw",
  import: "default",
  eager: true,
});

/** Every source file's text, keyed by its path inside src, such as "components/Button.astro". */
export const source: Record<string, string> = Object.fromEntries(
  Object.entries(raw).map(([path, text]) => [path.replace(/^\/src\//, ""), text]),
);

/** The design system pages show everything, so they never count as uses. */
export const isShowcase = (path: string) => /^(pages\/studio\/|components\/design\/)/.test(path);

/** Every source file outside the design system pages, as a path inside src and its text. */
export const sourceFiles = Object.entries(source)
  .filter(([path]) => !isShowcase(path))
  .map(([path, text]) => ({ path, text }));
