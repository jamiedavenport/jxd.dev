// Open source tool pages (/tools/ and /tools/<slug>/), and the tool the homepage features.
// Every fact here comes from the tool's own repository and docs. Star counts come from GitHub at
// build time (src/lib/github.ts), so they are never typed in.
import { lookup, tools, type Link, type ToolSlug } from "@/lib/catalog";
import type { Fact, Heading, PageCopy, Point } from "@/lib/content-types";
import { getStars, githubURL, type Repo } from "@/lib/github";

/** Why we publish tools, on /tools/. */
export const reasons: Point[] = [
  {
    title: "Proof you can inspect",
    body: "Our tools show how we build: typed, tested and documented. You can read the code before you hire us.",
  },
  {
    title: "Built for real use",
    body: "Each one solves a problem we had ourselves, then went public so other teams do not have to build it again.",
  },
  {
    title: "Maintained in public",
    body: "Each tool is checked, versioned and kept up to date, with issues answered by the people who wrote it.",
  },
];

type ToolDetail = Omit<PageCopy, "hero"> & {
  /** The hero's heading. The pitch is its description. */
  hero: Heading;
  /** The longer pitch, for the hero and the homepage. */
  pitch: string;
  /** The GitHub repository. Every GitHub link is built from it. */
  repo: Repo;
  /** Where the tool lives, besides GitHub: its site or docs first, which the hero links to. */
  links: [Link, ...Link[]];
  /** The command to copy, and a label for its kind (an install or a first call). */
  command: string;
  /** A short real example, with the file name shown above it and its language for highlighting. */
  example: { file: string; lang: "ts" | "sh" | "terraform"; code: string };
  /** Facts beside the star count. */
  facts: Fact[];
  features: Point[];
  /** The language, for structured data. */
  language: string;
  /** The closing offer on the tool's page. */
  hire: Point;
  /** A notice printed under the hero, when the tool needs one. */
  notice?: string;
};

const details: Record<ToolSlug, ToolDetail> = {
  policystack: {
    title: "PolicyStack: open privacy infrastructure",
    description:
      "PolicyStack is open source privacy infrastructure: privacy policy, cookie policy and consent from one typed config, rendered in your own app.",
    hero: { lead: "PolicyStack.", rest: "Privacy, built in." },
    pitch:
      "One typed config drives your privacy policy, your cookie policy and the consent that gates the cookies they describe, all rendered in your own app, never a third-party iframe.",
    repo: "jamiedavenport/policystack",
    links: [
      { href: "https://policystack.dev", label: "Website" },
      { href: "https://policystack.dev/docs", label: "Docs" },
    ],
    command: "bunx @policystack/cli init",
    example: {
      file: "policystack.ts",
      lang: "ts",
      code: `import { defineConfig, LegalBases } from "@policystack/sdk";
import * as scanned from "./policystack.gen";

export default defineConfig(
  {
    company: {
      name: "Acme",
      legalName: "Acme Ltd",
      contact: { email: "privacy@acme.com" },
    },
    jurisdictions: ["eea", "us-ca"],
    cookies: {
      used: { essential: true },
      context: { essential: { lawfulBasis: LegalBases.LegalObligation } },
    },
  },
  scanned,
);`,
    },
    facts: [
      { value: "5", label: "Frameworks" },
      { value: "<4 KB", label: "Consent core" },
      { value: "Apache-2.0", label: "Licence" },
    ],
    features: [
      {
        title: "Policy as code",
        body: "Your privacy and cookie policy as a typed config, rendered as components or Markdown.",
      },
      {
        title: "Consent that gates cookies",
        body: "A headless consent state machine, and a Vite plugin that fails the build on an ungated cookie.",
      },
      {
        title: "Finds what you forgot",
        body: "The Vite plugin scans your code for third parties and data you have not declared.",
      },
      {
        title: "Your own design",
        body: "No bundled banner: you build the consent UI with your own components.",
      },
      {
        title: "Ready for agents",
        body: "The CLI sets up your stack and prints a prompt to hand to a coding agent.",
      },
    ],
    language: "TypeScript",
    hire: {
      title: "Need privacy done properly?",
      body: "We can add PolicyStack to your product, write the config with you and build a consent flow that fits your design.",
    },
  },
  capd: {
    title: "Capd: save anything on your Mac",
    description:
      "Capd is a private, native macOS app to capture pages, text, links, notes and images, and find them in seconds with full-text search and OCR.",
    hero: { lead: "Capd.", rest: "Save it, find it fast." },
    pitch:
      "A private, native Mac app for the useful things you come across: pages, text, links, notes and images, found again in seconds. No account, no subscription, no telemetry.",
    repo: "jamiedavenport/capd",
    links: [
      { href: "https://capd.jxd.dev", label: "Docs" },
      { href: "https://github.com/jamiedavenport/capd/releases/latest", label: "Download" },
    ],
    command: "brew install jamiedavenport/tap/capd",
    example: {
      file: "Terminal",
      lang: "sh",
      code: `capd add https://example.com/article
capd add "Remember this" --note "Why"
capd search swift concurrency --site swift.org
capd export --format markdown
capd mcp`,
    },
    facts: [
      { value: "⌃⌥C", label: "Capture from anywhere" },
      { value: "0", label: "Accounts or telemetry" },
      { value: "macOS 26", label: "Native Mac app" },
    ],
    features: [
      {
        title: "Capture without breaking focus",
        body: "A hotkey, a drag to the menu bar or notch, the share sheet, or the capd command.",
      },
      {
        title: "Search more than bookmarks",
        body: "Titles, readable article text, selections, notes and text recognised inside images.",
      },
      {
        title: "Ask your library",
        body: "Private, on-device answers with clickable citations back to what you saved.",
      },
      {
        title: "Your data stays yours",
        body: "Everything lives in a local SQLite database, with network use limited and documented.",
      },
      {
        title: "Open to your tools",
        body: "Export to Markdown, script it from the command line, or give an AI assistant read-only access over MCP.",
      },
    ],
    language: "Swift",
    hire: {
      title: "Want a Mac app like this?",
      body: "We build native, private apps for Apple platforms in Swift and SwiftUI. Tell us what you have in mind.",
    },
  },
  arxivv: {
    title: "arXivv: arXiv papers for AI and agents",
    description:
      "arXivv is the missing data layer for arXiv: every paper as Markdown, JSON and sections, with an MCP server for agents. Swap one letter in the URL.",
    hero: { lead: "arXivv.", rest: "arXiv, ready for AI." },
    pitch:
      "The missing data layer for arXiv, built for AI. Swap arxiv.org for arxivv.org in any URL and get the paper as Markdown, JSON, sections or references, or connect an agent over MCP.",
    repo: "jamiedavenport/arxivv.org",
    links: [
      { href: "https://arxivv.org", label: "Website" },
      { href: "https://docs.arxivv.org", label: "Docs" },
    ],
    command: "curl https://arxivv.org/1706.03762.md",
    example: {
      file: "Terminal",
      lang: "sh",
      code: `curl https://arxivv.org/1706.03762.md            # the paper as Markdown
curl https://arxivv.org/1706.03762v7.json        # metadata and document tree
curl https://arxivv.org/1706.03762/outline.json  # one-call overview for agents
curl https://arxivv.org/1706.03762/sections/S3.2.md`,
    },
    facts: [
      { value: "1", label: "Letter to change" },
      { value: "8", label: "MCP tools for agents" },
      { value: "4", label: "arXiv hosts mirrored" },
    ],
    features: [
      {
        title: "A drop-in for arXiv",
        body: "The same paths, parameters and responses as arXiv on every host, so existing clients keep working.",
      },
      {
        title: "One document model",
        body: "Every paper parsed into one tree of sections, equations, figures, tables and citations, each with a stable anchor.",
      },
      {
        title: "Formats arXiv lacks",
        body: "Markdown, JSON, plain text, single sections, references, token counts and chunks for retrieval.",
      },
      {
        title: "Built for agents",
        body: "A stateless MCP server with tools to search, outline, read and cite papers.",
      },
      {
        title: "Runs at the edge",
        body: "Served from Cloudflare Workers, close to every reader.",
      },
    ],
    language: "TypeScript",
    hire: {
      title: "Need data your AI can use?",
      body: "We turn messy documents and APIs into clean, structured data and MCP servers that agents can work with.",
    },
    notice:
      "arXivv is an independent experiment. It is not affiliated with, endorsed by or operated by arXiv or Cornell University. arXiv is a registered trademark of Cornell University.",
  },
  "companies-house": {
    title: "Companies House SDK for TypeScript",
    description:
      "A fully typed TypeScript SDK for the Companies House API: all 34 endpoints, zero runtime dependencies, and checked against the live API every morning.",
    hero: { lead: "Companies House SDK.", rest: "The client it deserves." },
    pitch:
      "The TypeScript SDK Companies House should have built. Every endpoint typed, zero runtime dependencies, checked against the live API every morning.",
    repo: "jamiedavenport/companies-house",
    links: [
      { href: "https://companies-house.jxd.dev", label: "Docs" },
      { href: "https://www.npmjs.com/package/@jxdltd/companies-house", label: "npm" },
    ],
    command: "npm i @jxdltd/companies-house",
    example: {
      file: "example.ts",
      lang: "ts",
      code: `import { createCompaniesHouseClient } from "@jxdltd/companies-house";

const ch = createCompaniesHouseClient({ apiKey: process.env.CH_API_KEY! });

const { data } = await ch.getCompanyProfile({
  path: { company_number: "00445790" },
});

console.log(data?.company_name); // "TESCO PLC"`,
    },
    facts: [
      { value: "34", label: "Endpoints covered" },
      { value: "0", label: "Runtime dependencies" },
      { value: "06:00", label: "Daily live check (UTC)" },
    ],
    features: [
      {
        title: "Every endpoint typed",
        body: "All 34 endpoints of the Companies House Public Data API, with typed parameters and responses.",
      },
      {
        title: "Zero runtime dependencies",
        body: "Nothing extra to install, audit or keep up to date. ESM only.",
      },
      {
        title: "Checked against the live API daily",
        body: "The full integration suite runs against real companies every morning at 06:00 UTC.",
      },
      {
        title: "A curated OpenAPI 3.1 spec",
        body: "Built from primary sources and published under the MIT licence, so anyone can generate their own client.",
      },
      {
        title: "Built on native fetch",
        body: "Swap in your own fetch for timeouts, retries or testing. Errors come back as values.",
      },
    ],
    language: "TypeScript",
    hire: {
      title: "Building on Companies House?",
      body: "We can build company search, KYC checks and due diligence workflows on top of this SDK. Tell us what you need.",
    },
  },
  "orca-hcl": {
    title: "HCL for Orca: Terraform and OpenTofu syntax",
    description:
      "A free Orca plugin that highlights Terraform and OpenTofu files, .tofu included, and plain HCL, with the TextMate grammars HashiCorp publishes.",
    hero: { lead: "HCL for Orca.", rest: "Infra code, in colour." },
    pitch:
      "Orca shows .tofu files as plain text. This plugin highlights them, along with .tf, .tfvars, test files, lock files and every other HCL file, using the TextMate grammars HashiCorp publishes.",
    repo: "jxd-ltd/orca-hcl",
    links: [
      { href: "https://orca.dev/plugins/jxd-ltd.hcl?catalog=community", label: "Open in Orca" },
    ],
    command: "orca plugin install jxd-ltd.hcl --catalog community",
    example: {
      file: "main.tofu",
      lang: "terraform",
      code: `terraform {
  encryption {
    key_provider "pbkdf2" "state" {
      passphrase = var.state_passphrase
    }

    method "aes_gcm" "state" {
      keys = key_provider.pbkdf2.state
    }

    state {
      method   = method.aes_gcm.state
      enforced = true
    }
  }
}

locals {
  buckets = { for region in var.regions : region => "\${local.prefix}-\${region}" }
}`,
    },
    facts: [
      { value: "2", label: "HashiCorp grammars" },
      { value: "9", label: "File types" },
      { value: "MPL-2.0", label: "Licence" },
    ],
    features: [
      {
        title: "OpenTofu files too",
        body: ".tofu files get the same colours as .tf, encryption blocks included.",
      },
      {
        title: "HashiCorp's own grammars",
        body: "The TextMate grammars from hashicorp/syntax, unchanged.",
      },
      {
        title: "Tests, locks and CLI config",
        body: "Test files, mocks, .terraform.lock.hcl, .tofurc and every other .hcl file use the HCL grammar.",
      },
      {
        title: "Nothing runs",
        body: "The plugin is content only, so Orca installs it without asking for any access.",
      },
      {
        title: "Kept up to date",
        body: "A weekly check opens an issue with the new files when HashiCorp changes its grammars.",
      },
    ],
    language: "HCL",
    hire: {
      title: "Building on infrastructure as code?",
      body: "We keep every project's infrastructure in its repository, reviewed and deployed like the rest of the code. Tell us what you are building.",
    },
    notice:
      "Terraform is a trademark of HashiCorp, Inc. OpenTofu® is a registered trademark of LF Projects, LLC. This plugin is not made or endorsed by either.",
  },
};

/** Every tool: its catalog entry and its page content. The hero links to its site and GitHub. */
export const toolPages = tools.map((entry) => {
  const detail = details[entry.slug];
  const github: Link = { href: githubURL(detail.repo), label: "GitHub" };
  return {
    ...entry,
    ...detail,
    github,
    hero: {
      ...detail.hero,
      description: detail.pitch,
      primary: detail.links[0],
      secondary: github,
    },
  };
});
export type ToolPage = (typeof toolPages)[number];

/** The tool the homepage features. */
export const featuredTool = lookup(toolPages, "policystack");

/** Every tool, most GitHub stars first. Tools with no known count go last, in catalog order. */
export async function toolsByStars(): Promise<ToolPage[]> {
  const counts = await Promise.all(toolPages.map((tool) => getStars(tool.repo)));
  return toolPages
    .map((tool, i) => ({ tool, stars: counts[i] ?? -1 }))
    .toSorted((a, b) => b.stars - a.stars)
    .map(({ tool }) => tool);
}
