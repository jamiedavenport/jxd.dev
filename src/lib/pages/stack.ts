// Technology pages (/stack/<slug>/), keyed by the slugs in `stack` from src/lib/catalog.ts.
// Copy names no client or product. Stack confirmed on 2026-12-07; wording is a draft for Jamie to edit.
import { sections, stack, type ServiceSlug, type StackSlug } from "@/lib/catalog";
import type { Heading, PageCopy, Point, Question } from "@/lib/content-types";

type StackDetail = Omit<PageCopy, "title" | "hero"> & {
  /** Page title, without the site name. Defaults to "<name> development". */
  title?: string;
  /** The hero's heading. Its description is the meta description. */
  hero: Heading;
  why: Point[];
  services: ServiceSlug[];
  practices: Point[];
  faq: Question[];
};

const details: Record<StackSlug, StackDetail> = {
  rust: {
    hero: { lead: "Rust.", rest: "Fast and safe by design." },
    description:
      "We use Rust where speed and correctness matter most: servers, command-line tools and shared cores that run inside native apps.",
    why: [
      {
        title: "Fast without a runtime",
        body: "Compiled to native code, with no garbage collector pausing your users.",
      },
      {
        title: "Bugs caught at compile time",
        body: "The compiler rules out whole classes of crashes and data races before code ships.",
      },
      {
        title: "One core, every platform",
        body: "The same Rust code runs on the server, in a command-line tool and inside iPhone and Mac apps.",
      },
    ],
    services: ["mvp", "rescue", "engineers"],
    practices: [
      {
        title: "Typed contracts",
        body: "APIs defined once in Protobuf, with typed clients generated for every platform.",
      },
      {
        title: "Async from the start",
        body: "Tokio and Axum for servers that stay fast under load.",
      },
      {
        title: "Checked queries",
        body: "Database queries checked against the real schema when the code compiles.",
      },
    ],
    faq: [
      {
        q: "Is Rust overkill for a startup?",
        a: "Often, yes. We use it where speed or safety pays for itself, and TypeScript everywhere else.",
      },
      {
        q: "Can our team take over Rust code?",
        a: "Yes. We document as we go and help you hire Rust engineers when you need them.",
      },
    ],
  },
  swift: {
    title: "Swift app development",
    hero: { lead: "Swift.", rest: "Native iOS and Mac apps." },
    description:
      "We build native iPhone, iPad and Mac apps in Swift and SwiftUI, with widgets, offline support and the polish people expect from Apple.",
    why: [
      {
        title: "Truly native",
        body: "SwiftUI apps that feel at home on iOS and macOS, not a website in a wrapper.",
      },
      {
        title: "Fast and private",
        body: "On-device features such as text recognition and search, with no round trip to a server.",
      },
      {
        title: "Shared logic",
        body: "Business rules shared with your web app or a Rust core, so every platform stays in step.",
      },
    ],
    services: ["mvp", "prototypes", "engineers"],
    practices: [
      {
        title: "System features where they help",
        body: "Widgets, Shortcuts, share sheets and Live Activities, used when they make the app better.",
      },
      {
        title: "Projects built from code",
        body: "Xcode projects generated from configuration, so builds are repeatable and easy to review.",
      },
      {
        title: "In your hand from day one",
        body: "TestFlight builds from the start, so you hold the real app while it grows.",
      },
    ],
    faq: [
      {
        q: "Do you build for Android too?",
        a: "We build natively for Apple platforms and pair them with a web app that works everywhere else.",
      },
      {
        q: "Can you take over an existing iOS app?",
        a: "Yes. We review the code, fix what hurts users first and keep releasing.",
      },
    ],
  },
  claude: {
    title: "Claude AI development",
    hero: { lead: "Claude.", rest: "AI that does real work." },
    description:
      "We build AI features on Anthropic's Claude: assistants, writing tools and pipelines that turn messy input into structured, useful results.",
    why: [
      {
        title: "Strong at reasoning",
        body: "Claude follows complex instructions and writes clearly, so features need less hand-holding.",
      },
      {
        title: "Uses your tools",
        body: "Claude can call your own functions and data, so it acts on your product, not just talks about it.",
      },
      {
        title: "Built for business",
        body: "Anthropic does not train on API data by default, which keeps your customers' data yours.",
      },
    ],
    services: ["prototypes", "mvp", "engineers"],
    practices: [
      {
        title: "Tested against real examples",
        body: "Every AI feature is checked against real inputs before launch and after every change.",
      },
      {
        title: "Prompts in version control",
        body: "Prompts are code: reviewed, tested and released like everything else.",
      },
      {
        title: "Costs you can predict",
        body: "The right model for each job, with caching, so the bill grows slower than your usage.",
      },
    ],
    faq: [
      {
        q: "Do you only use Claude?",
        a: "No. Claude is our default for reasoning and writing; we use other models where they fit better.",
      },
      {
        q: "Can AI features go wrong?",
        a: "Yes, so we design for it: clear limits, a person in the loop where it matters, and tests on real cases.",
      },
    ],
  },
  mcp: {
    title: "MCP server development",
    hero: { lead: "MCP.", rest: "Open to AI agents." },
    description:
      "We build Model Context Protocol servers that let AI agents such as Claude read and act on your product, with secure sign-in and clear permissions.",
    why: [
      {
        title: "Agents as users",
        body: "More of your customers' work runs through AI assistants. MCP puts your product inside them.",
      },
      {
        title: "One integration",
        body: "An open standard, so one server works with Claude, ChatGPT and the other major assistants.",
      },
      {
        title: "Secure by default",
        body: "Agents sign in with OAuth like people do and only see what their user can.",
      },
    ],
    services: ["mvp", "prototypes", "engineers"],
    practices: [
      {
        title: "Small, well-named tools",
        body: "Each tool does one job with a clear name and description, so agents pick the right one.",
      },
      {
        title: "Permissions from your product",
        body: "The server reuses your existing roles, so an agent can never do more than its user.",
      },
      {
        title: "Tested with real agents",
        body: "We run real assistants against the server before release, not just unit tests.",
      },
    ],
    faq: [
      {
        q: "What is MCP?",
        a: "An open standard that lets AI assistants connect to apps and data, much like a USB port for AI.",
      },
      {
        q: "Is it safe to let agents in?",
        a: "Yes, with care. Agents sign in like people, act only within their user's permissions, and every action is logged.",
      },
    ],
  },
  laravel: {
    hero: { lead: "Laravel.", rest: "Rust speed, PHP fluency." },
    description:
      "We build new Laravel apps on Laravel Rust for performance and type safety, and we are fluent in Laravel PHP for the apps you already run.",
    why: [
      {
        title: "Laravel Rust",
        body: "The new Rust version of Laravel: the same conventions, compiled for speed and checked by the compiler.",
      },
      {
        title: "Fluent in PHP",
        body: "Years of Laravel PHP, from new builds to taking over large, long-lived apps.",
      },
      {
        title: "Everything built in",
        body: "Sign-in, queues, mail, AI and admin panels come with the framework, so we ship features, not plumbing.",
      },
    ],
    services: ["mvp", "rescue", "engineers"],
    practices: [
      {
        title: "Rust where speed matters",
        body: "New services on Laravel Rust; existing PHP apps stay in PHP until moving pays off.",
      },
      {
        title: "Typed from back to front",
        body: "Routes and data types shared with the React front end, so the two never drift.",
      },
      {
        title: "Tested with Pest",
        body: "Feature tests on every change, so releases many times a day stay safe.",
      },
    ],
    faq: [
      {
        q: "Should we move our PHP app to Laravel Rust?",
        a: "Not by default. Laravel Rust is new, so we move the parts where speed matters and keep the rest in PHP.",
      },
      {
        q: "Can you take over our Laravel app?",
        a: "Yes. We review it, fix what hurts users first and keep releasing every day.",
      },
    ],
  },
  cloudflare: {
    hero: { lead: "Cloudflare.", rest: "Close to every user." },
    description:
      "We build and host on Cloudflare's global network with Workers, Durable Objects and R2, so your product runs close to every user without servers.",
    why: [
      {
        title: "Fast everywhere",
        body: "Code runs in data centres in over 300 cities, a few milliseconds from your users.",
      },
      {
        title: "Real-time built in",
        body: "Durable Objects give live collaboration and shared state without a separate server.",
      },
      {
        title: "Nothing to run",
        body: "No servers to patch or scale. You pay for what you use, from almost nothing.",
      },
    ],
    services: ["mvp", "marketing", "engineers"],
    practices: [
      {
        title: "Infrastructure as code",
        body: "Every worker, bucket and domain defined in the repository and deployed from it.",
      },
      {
        title: "Static where possible",
        body: "Pages that can be built ahead are, and served from the edge for free.",
      },
      {
        title: "Previews for every change",
        body: "Each change gets its own preview address, so you can try it before it ships.",
      },
    ],
    faq: [
      {
        q: "Is Cloudflare only for static sites?",
        a: "No. Workers run full back ends, with databases, storage and real-time features.",
      },
      {
        q: "What does hosting cost?",
        a: "Most early products cost a few pounds a month to run, and grow with real usage.",
      },
    ],
  },
  typescript: {
    hero: { lead: "TypeScript.", rest: "One typed language." },
    description:
      "We build products in TypeScript from the database to the browser, so mistakes show up while we work, not in front of your customers.",
    why: [
      {
        title: "Fewer surprises",
        body: "Types catch whole classes of bugs before code ever runs.",
      },
      {
        title: "One language",
        body: "The same language on the server and in the browser keeps teams small and fast.",
      },
      {
        title: "Easy to hire for",
        body: "TypeScript is one of the most widely used languages, so your future team is easy to find.",
      },
    ],
    services: ["mvp", "prototypes", "rescue", "engineers"],
    practices: [
      {
        title: "Strict from the first commit",
        body: "Strict settings on day one cost nothing. Adding them later costs weeks.",
      },
      {
        title: "Types from one source",
        body: "We generate types from your API and database schema, so they never drift.",
      },
      {
        title: "Checked on every change",
        body: "Type checks run on every pull request, before anything reaches production.",
      },
    ],
    faq: [
      {
        q: "Can you work with our existing JavaScript code?",
        a: "Yes. We add TypeScript gradually, starting with the riskiest parts.",
      },
      {
        q: "Is TypeScript slower to write?",
        a: "Slightly at first. It saves far more time once the product grows.",
      },
    ],
  },
  react: {
    hero: { lead: "React.", rest: "Interfaces people love." },
    description:
      "We build fast, accessible React interfaces on a shared component system, so every new screen looks and works like the last one.",
    why: [
      {
        title: "A huge ecosystem",
        body: "Mature libraries for almost every problem, so we build less from scratch.",
      },
      {
        title: "Shared components",
        body: "A component system keeps the product consistent as it grows.",
      },
      {
        title: "Easy to hire for",
        body: "React skills are common, so your future team can pick up where we leave off.",
      },
    ],
    services: ["mvp", "prototypes", "engineers", "marketing"],
    practices: [
      {
        title: "Accessible by default",
        body: "Keyboard, screen reader and touch support are part of every component.",
      },
      {
        title: "Fast on real devices",
        body: "We test on mid-range phones and keep JavaScript to what each page needs.",
      },
      {
        title: "A design system you own",
        body: "Your components and tokens are documented and handed over with the code.",
      },
    ],
    faq: [
      {
        q: "Do you work with Next.js or other frameworks?",
        a: "Yes. We pick the framework that fits the product, and explain why.",
      },
      {
        q: "Can you improve an existing React app?",
        a: "Yes. We often start with performance and accessibility fixes.",
      },
    ],
  },
  astro: {
    hero: { lead: "Astro.", rest: "Instant page loads." },
    description:
      "We build marketing websites with Astro: fast pages, strong search performance and content your team can update without a developer.",
    why: [
      {
        title: "Fast by default",
        body: "Pages ship as plain HTML, with JavaScript only where it helps.",
      },
      {
        title: "Good for search",
        body: "Fast, well-structured pages give search engines exactly what they look for.",
      },
      {
        title: "Easy to edit",
        body: "Content lives in simple files or the content system your team already uses.",
      },
    ],
    services: ["marketing"],
    practices: [
      {
        title: "Performance budgets",
        body: "Every page has a size and speed budget, checked before it ships.",
      },
      {
        title: "Structured content",
        body: "Typed content collections keep pages consistent and easy to update.",
      },
      {
        title: "Search basics built in",
        body: "Sitemaps, structured data and social previews are set up from the start.",
      },
    ],
    faq: [
      {
        q: "Can our marketing team edit the site?",
        a: "Yes. We connect a content system or set up simple files, whichever suits your team.",
      },
      {
        q: "Can Astro work with our React components?",
        a: "Yes. Astro can render React components where you need interactivity.",
      },
    ],
  },
};

/** Every technology: its catalog entry and its page content. */
export const stackPages = stack.map((entry) => {
  const detail = details[entry.slug];
  return {
    ...entry,
    ...detail,
    title: detail.title ?? `${entry.name} development`,
    hero: {
      ...detail.hero,
      description: detail.description,
      secondary: { href: sections.stack.href, label: "Our stack" },
    },
  };
});
