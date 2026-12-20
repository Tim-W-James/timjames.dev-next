import { ROUTES } from "@constants/routes";
import { siteUrl } from "@constants/site";
import { authorJsonLd } from "@constants/structuredData";
import type { DevdottoArticleMeta } from "../types/devdottoArticle";
import articleModifiedAt from "./articleModifiedAt";

const articleJsonLd = (article: DevdottoArticleMeta) => {
  const url = `${siteUrl}${ROUTES.blog.route}/${article.slug}`;
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: article.title,
    description: article.description,
    image: article.social_image,
    datePublished: article.published_timestamp,
    dateModified: articleModifiedAt(article),
    author: authorJsonLd,
    url,
    mainEntityOfPage: url,
  };
};

export default articleJsonLd;
