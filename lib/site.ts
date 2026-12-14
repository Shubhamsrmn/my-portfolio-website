import { EMAIL, GITHUB, LEETCODE, LINKEDIN, MEDIUM, TWITTER } from "@/lib/content";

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
  jobTitle: "Software Engineer — Full-Stack, Frontend & Mobile",
  city: "Pune",
  region: "Maharashtra",
  country: "IN",
};

export const SITE_TITLE = "Shubham Nanaware — Software Engineer | Full-Stack, Frontend & Mobile";

export const SITE_DESCRIPTION =
  "Shubham Nanaware — Software Engineer in Pune (~4 yrs). Building production web & mobile apps with React, Next.js, React Native, TypeScript, Node.js & AWS.";

export const KEYWORDS = [
  "Shubham Nanaware",
  "Shubham Nanaware software engineer",
  "Shubham Nanaware developer",
  "Shubham Nanaware Pune",
  "Shubham Nanaware CentraLogic",
  "Shubhamsrmn",
  "Software Engineer Pune",
  "front-end developer",
  "frontend developer",
  "frontend developer Pune",
  "full-stack developer",
  "full-stack developer Pune",
  "full-stack software engineer",
  "React developer",
  "Next.js developer",
  "React Native developer",
  "React Native Expo developer",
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
  const rootUrl = `${SITE_URL}/`;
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
        url: rootUrl,
        mainEntityOfPage: `${SITE_URL}/#profile`,
        image: `${SITE_URL}/avatar.webp`,
        email: `mailto:${EMAIL}`,
        address: {
          "@type": "PostalAddress",
          addressLocality: PERSON.city,
          addressRegion: PERSON.region,
          addressCountry: PERSON.country,
        },
        hasOccupation: {
          "@type": "Occupation",
          name: "Full-Stack, Frontend & Mobile Software Engineer",
          occupationLocation: { "@type": "City", name: PERSON.city },
          skills: "React, Next.js, React Native, Expo, TypeScript, Node.js, PostgreSQL, DynamoDB, Redis, AWS, Docker, Jenkins",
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
        sameAs: [LINKEDIN, GITHUB, LEETCODE, MEDIUM, TWITTER],
      },
      {
        "@type": "WebSite",
        "@id": siteId,
        url: rootUrl,
        name: `${PERSON.name} — Portfolio`,
        alternateName: ["Shubhamsrmn", "shubhamsrmn.com"],
        description: SITE_DESCRIPTION,
        inLanguage: "en",
        publisher: { "@id": personId },
      },
      {
        "@type": "ProfilePage",
        "@id": `${SITE_URL}/#profile`,
        url: rootUrl,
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
