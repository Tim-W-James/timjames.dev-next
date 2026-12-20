/**
 * Structured data for search engines
 *
 * @see https://schema.org
 */
const JsonLd: React.FC<{ data: Record<string, unknown> }> = ({ data }) => (
  <script
    // biome-ignore lint/security/noDangerouslySetInnerHtml: "<" is escaped, so data cannot close the script tag
    dangerouslySetInnerHTML={{
      __html: JSON.stringify(data).replace(/</gu, "\\u003c"),
    }}
    type="application/ld+json"
  />
);

export default JsonLd;
