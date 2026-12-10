// schema.org structured data. Layout.astro emits the site-wide graph from `pageGraph` (WebSite, the
// ProfessionalService that stands for JXD, its founder, WebPage and BreadcrumbList); pages add their
// own nodes through its `schema` prop, built here, and link back to JXD by @id.
import { sections, type Link } from "@/lib/catalog";
import { githubURL, type Repo } from "@/lib/github";
import { ogImagePath } from "@/lib/og";
import { servicePages, type ServicePage } from "@/lib/pages/services";
import { site } from "@/lib/site";

/** A path on the site as an absolute URL. */
const absoluteURL = (path: string) => new URL(path, site.url).href;

/** @ids for the nodes every page shares. */
const schemaIds = {
  organization: absoluteURL("/#organization"),
  website: absoluteURL("/#website"),
  founder: absoluteURL("/#about"),
};

type Node = Record<string, unknown>;

/** A Service for one catalog service, provided by JXD. No offers: prices are "from" only. */
export function serviceSchema(page: ServicePage): Node {
  const url = absoluteURL(page.href);
  return {
    "@type": "Service",
    "@id": `${url}#service`,
    name: page.name,
    serviceType: page.serviceType,
    description: page.description,
    url,
    provider: { "@id": schemaIds.organization },
    areaServed: "Worldwide",
  };
}

/** Every service, for the services hub. */
export const allServicesSchema = () => servicePages.map(serviceSchema);

/** A city office as its own ProfessionalService, for locations that have one. */
export function locationSchema(page: {
  name: string;
  href: string;
  localBusiness?: boolean;
}): Node[] {
  if (!page.localBusiness) {
    return [];
  }
  const url = absoluteURL(page.href);
  return [
    {
      "@type": "ProfessionalService",
      "@id": `${url}#${page.name.toLowerCase()}`,
      name: `${site.name} ${page.name}`,
      parentOrganization: { "@id": schemaIds.organization },
      url,
      areaServed: page.name,
      address: { "@type": "PostalAddress", addressLocality: page.name, addressCountry: "GB" },
    },
  ];
}

/** An open source tool, in any language, written by JXD. */
export function toolSchema(tool: {
  name: string;
  pitch: string;
  href: string;
  repo: Repo;
  language: string;
}): Node {
  const url = absoluteURL(tool.href);
  return {
    "@type": "SoftwareSourceCode",
    "@id": `${url}#software`,
    name: tool.name,
    description: tool.pitch,
    url,
    codeRepository: githubURL(tool.repo),
    programmingLanguage: tool.language,
    author: { "@id": schemaIds.organization },
  };
}

/** A blog post, written by the founder and published by JXD. */
export function postSchema(post: {
  title: string;
  description: string;
  href: string;
  publishedAt: Date;
  updatedAt?: Date;
  authors: { name: string; role: string; url: string }[];
  /** Minutes to read. */
  minutes: number;
}): Node {
  const url = absoluteURL(post.href);
  return {
    "@type": "BlogPosting",
    "@id": `${url}#post`,
    headline: post.title,
    description: post.description,
    url,
    mainEntityOfPage: { "@id": `${url}#webpage` },
    image: absoluteURL(ogImagePath(post.href)),
    datePublished: post.publishedAt.toISOString(),
    dateModified: (post.updatedAt ?? post.publishedAt).toISOString(),
    inLanguage: "en-GB",
    // The founder already has a node on every page, so a post by them points to it.
    author: post.authors.map((author) =>
      author.name === site.author.name
        ? { "@id": schemaIds.founder }
        : { "@type": "Person", name: author.name, jobTitle: author.role, url: author.url },
    ),
    timeRequired: `PT${post.minutes}M`,
    publisher: { "@id": schemaIds.organization },
    isPartOf: { "@id": absoluteURL(`${sections.blog.href}#blog`) },
  };
}

/** The blog itself, on its hub, listing every post by @id. */
export function blogSchema(posts: { href: string }[]): Node {
  return {
    "@type": "Blog",
    "@id": absoluteURL(`${sections.blog.href}#blog`),
    name: `${site.name} blog`,
    url: absoluteURL(sections.blog.href),
    inLanguage: "en-GB",
    publisher: { "@id": schemaIds.organization },
    blogPost: posts.map((post) => ({ "@id": `${absoluteURL(post.href)}#post` })),
  };
}

/** The founder, on every page. */
const founder: Node = {
  "@type": "Person",
  "@id": schemaIds.founder,
  name: site.author.name,
  jobTitle: "Founder",
  sameAs: ["https://github.com/jamiedavenport"],
  worksFor: { "@id": schemaIds.organization },
};

type Page = {
  /** The full document title. */
  title: string;
  description: string;
  url: URL;
  image: { url: string; width: number; height: number };
  breadcrumbs?: Link[];
  /** The page's own nodes, such as a Service. */
  schema: Node[];
};

/** The structured data for one page: the site-wide nodes, the page's own and its breadcrumbs. */
export function pageGraph({ title, description, url, image, breadcrumbs, schema }: Page) {
  const homeURL = absoluteURL("/");
  const pageId = `${url.href}#webpage`;
  const breadcrumbId = `${url.href}#breadcrumbs`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": schemaIds.website,
        url: homeURL,
        name: site.name,
        description: site.description,
        inLanguage: "en-GB",
        publisher: { "@id": schemaIds.organization },
      },
      {
        "@type": "WebPage",
        "@id": pageId,
        url: url.href,
        name: title,
        description,
        inLanguage: "en-GB",
        isPartOf: { "@id": schemaIds.website },
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: image.url,
          width: image.width,
          height: image.height,
        },
        ...(breadcrumbs?.length ? { breadcrumb: { "@id": breadcrumbId } } : {}),
        ...(url.href === homeURL ? { about: { "@id": schemaIds.organization } } : {}),
      },
      ...(breadcrumbs?.length
        ? [
            {
              "@type": "BreadcrumbList",
              "@id": breadcrumbId,
              itemListElement: [{ label: "Home", href: "/" }, ...breadcrumbs].map((crumb, i) => ({
                "@type": "ListItem",
                position: i + 1,
                name: crumb.label,
                item: absoluteURL(crumb.href),
              })),
            },
          ]
        : []),
      ...schema,
      // JXD itself: a ProfessionalService, which schema.org counts as an Organization, so WebSite,
      // services and tools all point here by @id. London only: there is no street address yet.
      {
        "@type": "ProfessionalService",
        "@id": schemaIds.organization,
        name: site.name,
        legalName: site.legalName,
        url: homeURL,
        logo: absoluteURL(site.mark),
        image: absoluteURL(ogImagePath("/")),
        email: site.email,
        description: site.description,
        slogan: site.tagline,
        founder: { "@id": schemaIds.founder },
        sameAs: [site.githubURL, site.linkedinURL],
        areaServed: "Worldwide",
        address: {
          "@type": "PostalAddress",
          addressLocality: "London",
          addressCountry: "GB",
        },
      },
      founder,
    ],
  };
}
