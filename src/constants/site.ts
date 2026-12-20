import type { Metadata } from "next";

// biome-ignore lint/style/noProcessEnv: allowed for metadata
// biome-ignore lint/correctness/noProcessGlobal: allowed for metadata
export const siteUrl = process.env.SITE_URL || "https://timjames.dev";

export const sharedOpenGraph = {
  siteName: "Tim James Website",
  images: [
    {
      url: "/assets/images/logo.png",
      width: 800,
      height: 600,
      alt: "Tim James Logo",
    },
  ],
  type: "website",
  countryName: "Australia",
  locale: "en-AU",
} satisfies Metadata["openGraph"];

export const sharedTwitter = {
  card: "summary_large_image",
  creator: "@TimWJames",
  images: "/assets/images/logo.png",
} satisfies Metadata["twitter"];
