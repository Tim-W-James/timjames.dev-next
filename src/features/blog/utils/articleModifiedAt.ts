import type { DevdottoArticleMeta } from "../types/devdottoArticle";

/**
 * When an article last changed. Edits made to a draft can predate publication,
 * in which case the publish date is used.
 */
const articleModifiedAt = ({
  edited_at: editedAt,
  published_timestamp: publishedAt,
}: Pick<DevdottoArticleMeta, "edited_at" | "published_timestamp">): string =>
  editedAt && new Date(editedAt) > new Date(publishedAt)
    ? editedAt
    : publishedAt;

export default articleModifiedAt;
