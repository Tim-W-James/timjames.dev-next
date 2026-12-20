import Button from "@components/buttons/Button";
import JsonLd from "@components/JsonLd";
import { homeJsonLd } from "@constants/structuredData";
import BlogPostsCarouselWrapper from "@features/blog/components/BlogPostsCarouselWrapper";
import FadeInClient from "@layout/FadeInClient";
import ParallaxProviderClient from "@layout/ParallaxProviderClient";
import clsx from "clsx";
import type { Metadata } from "next";
import { BsFillArrowRightCircleFill } from "react-icons/bs";
import AboutMe from "./AboutMe";
import CoreTechnologies from "./CoreTechnologies";
import MajorProjects from "./MajorProjects";
import styles from "./page.module.scss";
import Skills from "./Skills";
import SocialLinks from "./SocialLinks";

export const metadata: Metadata = {
  alternates: {
    canonical: "https://timjames.dev",
  },
};

const Home: React.FC = () => (
  <ParallaxProviderClient>
    <JsonLd data={homeJsonLd} />
    <div
      className={clsx("text-center")}
      /* Force Google to use custom meta description for snippets */
      data-nosnippet
    >
      <FadeInClient delay={200} transitionDuration={400}>
        <header
          className={clsx(
            "flex place-content-center items-center",
            "flex-col",
            styles._textAlignment,
          )}
        >
          {/** biome-ignore lint/correctness/useUniqueElementIds: explicit fragment */}
          <h1 className={clsx(styles._heroTitle)} id="timjames">
            <span>
              <span className={clsx("rounded-lg", "bg-dark-shades")}>
                👋 Hello,
              </span>
              <br />
              <span className={clsx("rounded-lg", "bg-dark-shades")}>
                I&apos;m <b className={clsx("text-light-accent")}>Tim James</b>
              </span>
              <hr className={clsx("radial-border")} />
              <span className={clsx("rounded-lg", "bg-dark-shades")}>
                Full-Stack Developer
              </span>
            </span>
          </h1>
        </header>
      </FadeInClient>
      <main>
        <FadeInClient delay={200} transitionDuration={400}>
          <SocialLinks />
        </FadeInClient>
        <CoreTechnologies />
        <FadeInClient transitionDuration={200}>
          <div className={clsx("solid-background")}>
            <div className={clsx("container mx-auto pt-8")}>
              <AboutMe />
              <BlogPostsCarouselWrapper isOptional />
              <MajorProjects />
              <Skills />
              <div className={clsx("mt-8 flex justify-center")}>
                <Button
                  icon={<BsFillArrowRightCircleFill />}
                  iconRight
                  isLight
                  label="Contact Me"
                  mode="route"
                  to="/contact"
                  tooltip="Get in touch"
                />
              </div>
            </div>
            <div className={clsx("pb-16")} />
          </div>
        </FadeInClient>
      </main>
    </div>
  </ParallaxProviderClient>
);

export default Home;
