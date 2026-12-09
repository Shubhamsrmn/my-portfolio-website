import { EMAIL, GITHUB, LINKEDIN } from "@/lib/content";

/**
 * Canonical site origin. Set NEXT_PUBLIC_SITE_URL in the hosting provider (e.g. https://yourdomain.com)
 * BEFORE going live: canonical, Open Graph, sitemap and structured data are all built from it.
 */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000")
).replace(/\/+$/, "");

if (
  process.env.NODE_ENV === "production" &&
  !process.env.NEXT_PUBLIC_SITE_URL &&
  !process.env.VERCEL_PROJECT_PRODUCTION_URL
) {
  console.warn(
    "\n[SEO] NEXT_PUBLIC_SITE_URL is not set. Canonical URL, sitemap, robots and Open Graph URLs will point to http://localhost:3000. Set it before deploying.\n",
  );
}

export const PERSON = {
  name: "Shubham Nanaware",
  alternateName: "Shubhamsrmn",
  jobTitle: "Full-Stack, Frontend & Mobile Developer",
  city: "Pune",
  region: "Maharashtra",
  country: "IN",
};

export const SITE_TITLE = "Shubham Nanaware | Full-Stack, Frontend & Mobile Developer";

export const SITE_DESCRIPTION =
  "Portfolio of Shubham Nanaware, a Full-Stack & Frontend Developer in Pune, India. Nearly 4 years building React, Next.js, React Native, Node.js & AWS apps.";

export const KEYWORDS = [
  "Shubham Nanaware",
  "Shubhamsrmn",
  "front-end developer",
  "frontend developer",
  "frontend developer Pune",
  "full-stack developer",
  "full-stack developer Pune",
  "full-stack software engineer",
  "React developer",
  "Next.js developer",
  "React Native developer",
  "Expo developer",
  "Node.js developer",
  "TypeScript developer",
  "AWS",
  "PostgreSQL",
  "DynamoDB",
  "Redis",
  "mobile app developer India",
  "software engineer portfolio",
];

/**
 * schema.org graph: Person + WebSite + ProfilePage, for rich results and knowledge-graph matching.
 * Evaluated at static build time so `dateModified` tracks the latest deployment.
 */
export function buildJsonLd(lastModified = new Date().toISOString()) {
  const personId = `${SITE_URL}/#person`;
  const siteId = `${SITE_URL}/#website`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": personId,
        name: PERSON.name,
        alternateName: PERSON.alternateName,
        givenName: "Shubham",
        familyName: "Nanaware",
        jobTitle: PERSON.jobTitle,
        description: SITE_DESCRIPTION,
        url: SITE_URL,
        mainEntityOfPage: `${SITE_URL}/#profile`,
        image: `${SITE_URL}/avatar.webp`,
        email: `mailto:${EMAIL}`,
        address: {
          "@type": "PostalAddress",
          addressLocality: PERSON.city,
          addressRegion: PERSON.region,
          addressCountry: PERSON.country,
        },
        worksFor: { "@type": "Organization", name: "CentraLogic" },
        alumniOf: {
          "@type": "CollegeOrUniversity",
          name: "Modern Education Society's Wadia College of Engineering, Pune University",
        },
        knowsAbout: [
          "Frontend Development",
          "Full-Stack Development",
          "Mobile App Development",
          "React",
          "Next.js",
          "React Native",
          "Expo",
          "TypeScript",
          "JavaScript",
          "Tailwind CSS",
          "Redux Toolkit",
          "TanStack Query",
          "Node.js",
          "Express.js",
          "PostgreSQL",
          "DynamoDB",
          "Redis",
          "AWS",
          "Docker",
          "Jenkins",
          "REST APIs",
          "OAuth 2.0",
          "Okta SSO",
          "Web accessibility",
          "Internationalization",
        ],
        sameAs: [LINKEDIN, GITHUB],
      },
      {
        "@type": "WebSite",
        "@id": siteId,
        url: SITE_URL,
        name: `${PERSON.name} — Portfolio`,
        description: SITE_DESCRIPTION,
        inLanguage: "en",
        publisher: { "@id": personId },
      },
      {
        "@type": "ProfilePage",
        "@id": `${SITE_URL}/#profile`,
        url: SITE_URL,
        name: SITE_TITLE,
        description: SITE_DESCRIPTION,
        dateCreated: "2026-11-09T00:00:00.000Z",
        dateModified: lastModified,
        isPartOf: { "@id": siteId },
        mainEntity: { "@id": personId },
        inLanguage: "en",
      },
    ],
  };
}
