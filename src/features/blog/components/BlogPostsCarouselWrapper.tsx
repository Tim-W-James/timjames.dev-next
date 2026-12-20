import { connection } from "next/server";
import { devdottoArticlesMeta } from "../services/devdottoArticle";
import BlogPostsCarousel from "./BlogPostsCarousel";

const articlesToDisplay = 10;

type BlogPostsCarouselProps = {
  /**
   * Title for the carousel widget
   */
  title?: string | undefined;
  /**
   * Slugs for posts to exclude from carousel
   */
  excludeSlugs?: string[] | undefined;
  /**
   * Hide the carousel, rather than fail the page, if articles are unavailable
   */
  isOptional?: boolean | undefined;
};

/**
 * Carousel to display latest blog posts
 */
const BlogPostsCarouselWrapper: React.FC<BlogPostsCarouselProps> = async ({
  title,
  excludeSlugs,
  isOptional,
}) => {
  const latestArticles = await devdottoArticlesMeta(articlesToDisplay).catch(
    async (error: unknown) => {
      if (!isOptional) {
        throw error;
      }
      // Only continues for pages rendered per request, such as for some crawlers.
      // Prerendering fails here, so Next.js keeps serving the last good page
      // instead of replacing it with one that has no articles.
      await connection();
      return [];
    },
  );

  return latestArticles.length > 0 ? (
    <BlogPostsCarousel
      articles={latestArticles}
      excludeSlugs={excludeSlugs}
      title={title}
    />
  ) : null;
};

export default BlogPostsCarouselWrapper;
