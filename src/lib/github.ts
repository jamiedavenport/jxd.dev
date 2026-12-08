// GitHub star counts for the open source tools, fetched from the public API at build time.
// Counts are cached on disk for six hours (node_modules/.cache), so the dev server and repeat builds
// stay inside GitHub's limit of 60 unauthenticated calls an hour. When GitHub refuses or cannot be
// reached, the last known count is used; with no count at all, it is left out and the build carries
// on. Set GITHUB_TOKEN (or GH_TOKEN) to lift the limit; CI does.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

/** A GitHub repository as "owner/name". */
export type Repo = `${string}/${string}`;

const cacheFile = "node_modules/.cache/jxd/github-stars.json";
const fresh = 6 * 60 * 60 * 1000;
// After a failed call, pages rendered in the next minute use what is known instead of each waiting
// up to five seconds for GitHub again.
const retryAfter = 60 * 1000;

type Cached = { stars: number; fetchedAt: number };

const isCached = (value: unknown): value is Cached =>
  typeof value === "object" &&
  value !== null &&
  "stars" in value &&
  typeof value.stars === "number" &&
  "fetchedAt" in value &&
  typeof value.fetchedAt === "number";

function readCache(): Record<string, Cached> {
  try {
    const data: unknown = JSON.parse(readFileSync(cacheFile, "utf8"));
    if (typeof data !== "object" || data === null) {
      return {};
    }
    // Keep only well-formed entries, so a hand-edited or older cache cannot break a build.
    return Object.fromEntries(Object.entries(data).filter(([, entry]) => isCached(entry)));
  } catch {
    return {};
  }
}

function writeCache(repo: string, stars: number) {
  try {
    const cache = readCache();
    cache[repo] = { stars, fetchedAt: Date.now() };
    mkdirSync(dirname(cacheFile), { recursive: true });
    writeFileSync(cacheFile, JSON.stringify(cache, null, 2));
  } catch {
    // A cache that cannot be written only costs another call next time.
  }
}

const isRepo = (value: unknown): value is { stargazers_count: number } =>
  typeof value === "object" &&
  value !== null &&
  "stargazers_count" in value &&
  typeof value.stargazers_count === "number";

const failedAt = new Map<string, number>();

async function fetchStars(repo: Repo): Promise<number | undefined> {
  const cached = readCache()[repo];
  if (cached && Date.now() - cached.fetchedAt < fresh) {
    return cached.stars;
  }
  const failed = failedAt.get(repo);
  if (failed !== undefined && Date.now() - failed < retryAfter) {
    return cached?.stars;
  }
  const token = process.env.GITHUB_TOKEN ?? process.env.GH_TOKEN;
  try {
    const response = await fetch(`https://api.github.com/repos/${repo}`, {
      headers: {
        Accept: "application/vnd.github+json",
        "User-Agent": "jxd.dev build",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      signal: AbortSignal.timeout(5000),
    });
    if (!response.ok) {
      failedAt.set(repo, Date.now());
      console.warn(`[github] ${repo}: ${response.status}, using the last known star count`);
      return cached?.stars;
    }
    const data: unknown = await response.json();
    if (!isRepo(data)) {
      failedAt.set(repo, Date.now());
      return cached?.stars;
    }
    failedAt.delete(repo);
    writeCache(repo, data.stargazers_count);
    return data.stargazers_count;
  } catch (error) {
    failedAt.set(repo, Date.now());
    console.warn(`[github] ${repo}: ${String(error)}, using the last known star count`);
    return cached?.stars;
  }
}

const pending = new Map<string, Promise<number | undefined>>();

/** The repository's star count, such as 166, or undefined when no count has ever been fetched. */
export function getStars(repo: Repo): Promise<number | undefined> {
  let stars = pending.get(repo);
  if (!stars) {
    stars = fetchStars(repo);
    pending.set(repo, stars);
    // Forget a miss, so a later page asks again (after `retryAfter`) instead of hiding the count
    // for the whole session.
    void stars.then((count) => {
      if (count === undefined) {
        pending.delete(repo);
      }
    });
  }
  return stars;
}

/** Fewer stars than this reads as an empty project, so the count is left off the page. */
const minShownStars = 5;

/** The star count to print, or undefined when it is unknown or below `minShownStars`. */
export async function getShownStars(repo: Repo): Promise<number | undefined> {
  const stars = await getStars(repo);
  return stars !== undefined && stars >= minShownStars ? stars : undefined;
}

/** The repository's page on GitHub. */
export function githubURL(repo: Repo): string {
  return `https://github.com/${repo}`;
}

/** "166", "1.2k", "48k", "1.5M": a count shortened to at most one decimal place. */
export function formatCount(count: number): string {
  const units = [
    { size: 1_000_000, suffix: "M" },
    { size: 1000, suffix: "k" },
  ];
  for (const [index, { size, suffix }] of units.entries()) {
    if (count < size) {
      continue;
    }
    const short = Number((count / size).toFixed(1));
    // 999,950 rounds to 1000k: show it in the next unit up instead.
    const larger = units[index - 1];
    if (short >= 1000 && larger) {
      return `${Number((count / larger.size).toFixed(1))}${larger.suffix}`;
    }
    return `${short}${suffix}`;
  }
  return String(count);
}

/** "1 star", "166 stars", "1.2k stars". */
export function formatStars(stars: number): string {
  return `${formatCount(stars)} ${stars === 1 ? "star" : "stars"}`;
}
