import { siteUrl } from "./site";

/**
 * Reference to the site's author, shared so that search engines treat each
 * mention as the same person
 */
export const authorJsonLd = {
  "@type": "Person",
  "@id": `${siteUrl}/#person`,
  name: "Tim James",
  url: siteUrl,
} as const;

export const homeJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      name: "Tim James",
      url: siteUrl,
      inLanguage: "en-AU",
      publisher: { "@id": authorJsonLd["@id"] },
    },
    {
      ...authorJsonLd,
      alternateName: "Tim William James",
      jobTitle: "Full-Stack Software Engineer",
      sameAs: [
        "https://www.linkedin.com/in/timothy-william-james/",
        "https://github.com/Tim-W-James",
        "https://twitter.com/TimWJames",
        "https://dev.to/timwjames",
        "https://medium.com/@twjames",
      ],
    },
  ],
} as const;
