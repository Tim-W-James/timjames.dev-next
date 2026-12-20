import type { RoutePaths } from "@constants/routes";
import { sharedOpenGraph, sharedTwitter } from "@constants/site";
import type { Metadata } from "next";

type PageMetadataProps = {
  title: string;
  description: string;
  route: RoutePaths;
};

/**
 * Metadata for a static page. Next.js replaces nested fields such as `openGraph`
 * rather than merging them with the layout, so they are set in full here.
 */
export const pageMetadata = ({
  title,
  description,
  route,
}: PageMetadataProps): Metadata => {
  const socialTitle = `${title} | Tim James`;
  return {
    title,
    description,
    alternates: { canonical: route },
    openGraph: {
      ...sharedOpenGraph,
      title: socialTitle,
      description,
      url: route,
    },
    twitter: { ...sharedTwitter, title: socialTitle, description },
  };
};
