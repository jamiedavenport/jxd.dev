import { LegalBases, Voluntary, defineConfig } from "@policystack/sdk";
import { site } from "@/lib/site";

export default defineConfig({
  company: {
    name: site.name,
    legalName: site.legalName,
    address: "London, United Kingdom",
    contact: { email: site.email },
  },
  effectiveDate: "2026-12-09",
  jurisdictions: ["uk", "eea"],
  data: {
    collected: {
      "Contact information": ["Name", "Email address", "Message contents"],
      "Usage data": ["IP address", "Pages requested"],
      "Analytics data": [
        "Random visitor ID",
        "Pages viewed and links followed",
        "Referring site and campaign tags",
        "Country, browser, operating system and device type",
      ],
    },
    context: {
      "Contact information": {
        purpose: "To respond to enquiries and run engagements",
        lawfulBasis: LegalBases.LegitimateInterests,
        retention: "For the duration of our correspondence",
        provision: Voluntary("None. You can choose not to contact us."),
      },
      "Usage data": {
        purpose: "To operate the site securely and diagnose problems",
        lawfulBasis: LegalBases.LegitimateInterests,
        retention: "30 days",
        provision: Voluntary("None. The site works without it."),
      },
      "Analytics data": {
        purpose: "To understand how the site is used and improve it",
        lawfulBasis: LegalBases.LegitimateInterests,
        retention: "2 years",
        provision: Voluntary("None. The site works without it."),
      },
    },
  },
  thirdParties: [
    {
      name: "Cloudflare",
      purpose: "Hosting and content delivery",
      policyUrl: "https://www.cloudflare.com/privacypolicy/",
    },
    {
      name: "OpenPanel",
      purpose: "Cookieless website analytics",
      policyUrl: "https://openpanel.dev/privacy",
    },
    {
      name: "Borough",
      purpose: "Telemetry and analytics, at borough.dev",
    },
  ],
  cookies: {
    used: {
      essential: true,
      analytics: true,
      functional: false,
      marketing: false,
    },
    context: {
      essential: { lawfulBasis: LegalBases.LegalObligation },
      analytics: { lawfulBasis: LegalBases.LegitimateInterests },
      functional: { lawfulBasis: LegalBases.Consent },
      marketing: { lawfulBasis: LegalBases.Consent },
    },
  },
  trackingTechnologies: [
    "Local storage, set by Borough: borough.visitor holds a random visitor ID, so we count a returning visitor once, and borough.session holds the current visit, which ends after 30 minutes without activity. A browser that sends Global Privacy Control gets neither.",
  ],
  automatedDecisionMaking: [],
});
