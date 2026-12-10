// Company facts, shared by the site, the og-images integration and the scripts. Plain TypeScript
// with no path aliases, so astro.config.mjs and the scripts can load it too.

/** The tagline as a heading in two sentences, as the homepage prints it. */
const headline = { lead: "AI at full speed.", rest: "Engineers at the helm." };

export const site = {
  name: "JXD",
  legalName: "JXD Ltd",
  /** The canonical origin. www.jxd.dev serves the same site. */
  url: "https://jxd.dev",
  headline,
  tagline: `${headline.lead} ${headline.rest}`,
  description:
    "JXD is a London software consultancy. Experienced engineers build your product at AI speed, with the UX and quality AI alone misses.",
  email: "hello@jxd.dev",
  bookingURL: "https://cal.com/jamiedavenport/chat-with-jxd",
  githubURL: "https://github.com/jxd-ltd",
  linkedinURL: "https://www.linkedin.com/company/jxd-dev",
  mark: "/images/jxd.svg",
  /** Where JXD works, as the footer, the about facts and the contact page print it. */
  location: "London and Leeds, working worldwide",
  author: {
    name: "Jamie Davenport",
  },
};
