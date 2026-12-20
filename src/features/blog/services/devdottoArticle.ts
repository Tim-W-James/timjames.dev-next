import { cacheLife, cacheTag } from "next/cache";
import type { z } from "zod";
import type DevdottoArticle from "../types/devdottoArticle";
import {
  type DevdottoArticleMeta,
  devdottoArticleSchema,
  devdottoArticlesMetaSchema,
} from "../types/devdottoArticle";

// Setup API endpoints and queries
const DEV_DOT_TO_USERNAME = "timwjames";
const ARTICLES_API = "https://dev.to/api/articles";
const NOT_FOUND_STATUS = 404;
const REQUEST_TIMEOUT_MS = 10_000;

const request = (endpoint: string) =>
  fetch(endpoint, { signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS) });

const parseResponse = async <T>(
  response: Response,
  schema: z.ZodType<T>,
): Promise<T> => {
  if (!response.ok) {
    throw new Error(
      `Failed to fetch from [${response.url}]. Received status [${response.status} - ${response.statusText}] and body [${await response.text()}]`,
    );
  }
  const validated = schema.safeParse(await response.json());
  if (!validated.success) {
    throw new Error(`Failed to validate response from [${response.url}]`, {
      cause: validated.error,
    });
  }
  return validated.data;
};

/**
 * Get a single dev.to article
 *
 * @param slug - URL slug (title) for the article
 * @returns the article, or `undefined` if it does not exist
 * @throws if dev.to is unavailable or responds unexpectedly. Throwing keeps the
 * failure out of the cache, so the last successful render is served instead.
 */
const devdottoArticle = async (
  slug: string,
): Promise<DevdottoArticle | undefined> => {
  "use cache";
  cacheLife("default");
  cacheTag("all-articles", `article-${slug}`);

  const response = await request(
    `${ARTICLES_API}/${DEV_DOT_TO_USERNAME}/${slug}`,
  );
  return response.status === NOT_FOUND_STATUS
    ? undefined
    : parseResponse(response, devdottoArticleSchema);
};

const maxArticlesToFetch = 50;

/**
 * Get all articles from dev.to
 *
 * @param articles - number of articles to return
 * @param page - pagination
 * @throws if dev.to is unavailable or responds unexpectedly. Throwing keeps the
 * failure out of the cache, so the last successful render is served instead.
 */
export const devdottoArticlesMeta = async (
  articles: number = maxArticlesToFetch,
  page?: number,
): Promise<DevdottoArticleMeta[]> => {
  "use cache";
  cacheLife("default");
  cacheTag(`article-list-${articles}-${page ?? 1}`);

  const response = await request(
    `${ARTICLES_API}?${new URLSearchParams({
      username: DEV_DOT_TO_USERNAME,
      // biome-ignore lint/style/useNamingConvention: matches API
      per_page: String(articles),
      page: String(page ?? 1),
    })}`,
  );
  return parseResponse(response, devdottoArticlesMetaSchema);
};

export default devdottoArticle;
