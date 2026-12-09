// An interface, so it merges with Astro's ImportMetaEnv. A type alias would replace it.
// oxlint-disable-next-line typescript/consistent-type-definitions
interface ImportMetaEnv {
  /** The commit the build was made from, set in astro.config.mjs. Borough reads source maps by it. */
  readonly BOROUGH_COMMIT: string;
}
