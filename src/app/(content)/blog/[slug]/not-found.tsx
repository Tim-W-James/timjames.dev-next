import Button from "@components/buttons/Button";
import { clsx } from "clsx";
import type { Metadata } from "next";
import { BsFillArrowLeftCircleFill } from "react-icons/bs";

export const metadata: Metadata = {
  title: "Article Not Found",
  description:
    "The requested article could not be found. Please check the URL and try again.",
};

const ArticleNotFound: React.FC = () => (
  <>
    <header
      className={clsx(
        "mx-auto flex place-content-center items-center px-8 text-center",
        "flex-col",
      )}
    >
      {/** biome-ignore lint/correctness/useUniqueElementIds: explicit fragment */}
      <h1 className={clsx("font-bold text-8xl text-light-accent")} id="404">
        404
      </h1>
      <h2>
        <span className={clsx("text-danger")}>Oops!</span> Article not found.
      </h2>
      <h3>The article you&apos;re looking for doesn&apos;t exist.</h3>
      <br />
    </header>
    <div className={clsx("mb-8 flex justify-center")}>
      <Button
        icon={<BsFillArrowLeftCircleFill />}
        isLight
        label="Article List"
        mode="route"
        to="/blog"
        tooltip="Back to article list"
      />
    </div>
  </>
);

export default ArticleNotFound;
