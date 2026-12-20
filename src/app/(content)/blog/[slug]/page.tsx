import JsonLd from "@components/JsonLd";
import { ROUTES } from "@constants/routes";
import BlogArticle from "@features/blog/components/BlogArticle";
import devdottoArticle, {
  devdottoArticlesMeta,
} from "@features/blog/services/devdottoArticle";
import articleJsonLd from "@features/blog/utils/articleJsonLd";
import articleModifiedAt from "@features/blog/utils/articleModifiedAt";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

export const instant = false;

export const generateStaticParams = async () => {
  const articles = await devdottoArticlesMeta();
  // Cache Components requires at least one path, so an empty blog prerenders a 404
  return articles.length > 0
    ? articles.map(({ slug }) => ({ slug }))
    : [{ slug: "no-articles" }];
};

/** Data-level caching avoids duplicate requests between metadata and page */
const articleOrNotFound = async (slug: string) =>
  (await devdottoArticle(slug)) ?? notFound();

export const generateMetadata = async ({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> => {
  const { slug } = await params;
  const article = await articleOrNotFound(slug);
  const { title, description } = article;
  const url = `${ROUTES.blog.route}/${slug}`;
  const images = [{ url: article.social_image, width: 1000, height: 500 }];
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      images,
      siteName: "Tim James Blog",
      url,
      type: "article",
      publishedTime: article.published_timestamp,
      modifiedTime: articleModifiedAt(article),
      countryName: "Australia",
      locale: "en-AU",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      creator: "@TimWJames",
      images,
    },
  };
};

const Article: React.FC<{
  params: Promise<{ slug: string }>;
}> = async ({ params }) => {
  const { slug } = await params;
  const article = await articleOrNotFound(slug);
  return (
    <>
      <JsonLd data={articleJsonLd(article)} />
      <BlogArticle article={article} />
    </>
  );
};

export default Article;
