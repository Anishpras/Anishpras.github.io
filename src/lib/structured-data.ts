import type { Person, WebSite } from "schema-dts";

import { SITE_INFO } from "@/config/site";
import { HIRE, type Service, servicePath, SERVICES } from "@/data/hire";
import { USER } from "@/data/user";
import { SOCIAL_LINKS } from "@/features/profile/data/social-links";

export const PERSON_ID = `${SITE_INFO.url}/#person`;
export const WEBSITE_ID = `${SITE_INFO.url}/#website`;
export const SERVICE_ID = `${SITE_INFO.url}${HIRE.path}#service`;
export const ORCID_URL = `https://orcid.org/${USER.orcid}`;

/** Turn a site-relative path into an absolute URL on the canonical host. */
export function absoluteUrl(path: string) {
  if (/^https?:\/\//.test(path)) return path;
  return `${SITE_INFO.url}${path.startsWith("/") ? "" : "/"}${path}`;
}

/** Serialise JSON-LD for a <script type="application/ld+json"> tag. */
export function toJsonLd(data: object) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export function getPersonJsonLd(): Person {
  return {
    "@type": "Person",
    "@id": PERSON_ID,
    name: USER.displayName,
    givenName: USER.firstName,
    familyName: USER.lastName,
    alternateName: USER.username,
    url: SITE_INFO.url,
    image: absoluteUrl(USER.avatar),
    jobTitle: USER.jobTitle,
    description: USER.bio,
    identifier: {
      "@type": "PropertyValue",
      propertyID: "ORCID",
      value: USER.orcid,
      url: ORCID_URL,
    },
    sameAs: [...SOCIAL_LINKS.map((item) => item.href), ORCID_URL],
    worksFor: USER.jobs.map((job) => ({
      "@type": "Organization",
      name: job.company,
      url: job.website,
    })),
    knowsAbout: [
      "Full-stack web development",
      "TypeScript",
      "React",
      "Next.js",
      "Node.js",
      "Python",
      "AI agents",
      "Voice AI",
      "Model Context Protocol",
      "OpenAPI",
      "AI security",
      "Privacy engineering",
      "Client-side encryption",
    ],
    hasOccupation: {
      "@type": "Occupation",
      name: "Freelance full-stack and AI engineer",
      occupationLocation: HIRE.regions.map((name) => ({
        "@type": "AdministrativeArea",
        name,
      })),
    },
    email: `mailto:${HIRE.email}`,
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "freelance and contract enquiries",
      email: HIRE.email,
      url: absoluteUrl(HIRE.path),
      availableLanguage: "English",
    },
  };
}

/** The freelance offer on /hire. Entity markup only: no rich result for remote services. */
export function getProfessionalServiceJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": SERVICE_ID,
    name: `${USER.displayName}, freelance full-stack and AI engineer`,
    url: absoluteUrl(HIRE.path),
    image: absoluteUrl(USER.avatar),
    email: HIRE.email,
    founder: { "@id": PERSON_ID },
    areaServed: HIRE.regions.map((name) => ({ "@type": "Place", name })),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Engineering services",
      itemListElement: SERVICES.map((service) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          "@id": `${absoluteUrl(servicePath(service))}#service`,
          name: service.title,
          url: absoluteUrl(servicePath(service)),
          description: service.summary,
          provider: { "@id": PERSON_ID },
        },
      })),
    },
  };
}

export function getWebSiteJsonLd(): WebSite {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    name: SITE_INFO.name,
    url: SITE_INFO.url,
    alternateName: [USER.username],
    inLanguage: "en",
    publisher: { "@id": PERSON_ID },
  };
}

/** WebSite and Person, emitted once per page from the root layout. */
export function getSiteGraphJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [getWebSiteJsonLd(), getPersonJsonLd()],
  };
}

/** BreadcrumbList for a page, from (name, path) pairs starting at the home page. */
export function getBreadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

/** A single freelance service page under /hire. */
export function getServiceJsonLd(service: Service) {
  const url = absoluteUrl(servicePath(service));
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${url}#service`,
    name: service.title,
    serviceType: service.heading,
    url,
    description: service.intro,
    provider: { "@id": PERSON_ID },
    areaServed: HIRE.regions.map((name) => ({ "@type": "Place", name })),
  };
}
