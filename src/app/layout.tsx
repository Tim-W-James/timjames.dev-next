import type { Metadata, Viewport } from "next";
import Image from "next/image";
import "@styles/main.scss";
import backgroundImage from "@assets/images/bg-aurora.jpg";
import AccessibilityProvider from "@components/AccessiblityProvider";
import ErrorBoundaryClient from "@components/ErrorBoundaryClient";
import { sharedOpenGraph, sharedTwitter, siteUrl } from "@constants/site";
import Footer from "@layout/Footer";
import Navbar from "@layout/nav/Navbar";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { clsx } from "clsx";
import { Outfit } from "next/font/google";
import { Suspense } from "react";

const outfit = Outfit({
  display: "swap",
  subsets: ["latin"],
  variable: "--font-outfit",
  weight: "400",
});

export const metadata: Metadata = {
  title: {
    template: "%s | Tim James",
    default: "Tim James | Full-Stack Software Engineer 🚀",
  },
  description:
    "Hi, I'm Tim William James, a full-stack developer from Canberra, Australia. My core technologies include TypeScript, React, and AWS.",
  authors: {
    name: "Tim William James",
    url: siteUrl,
  },
  creator: "Tim William James",
  publisher: "Tim William James",
  robots: "index, follow",
  manifest: "/manifest.json",
  icons: {
    icon: "/favicon.ico",
    apple: "/assets/images/logo.png",
  },
  metadataBase: new URL(siteUrl),
  openGraph: {
    ...sharedOpenGraph,
    title: "Tim James | Full-Stack Software Engineer 🚀",
    description:
      "Hi, I'm Tim William James, a full-stack developer from Canberra, Australia. My core technologies include TypeScript, React, and AWS.",
    url: siteUrl,
  },
  twitter: {
    ...sharedTwitter,
    title: "Tim James | Full-Stack Software Engineer 🚀",
    description:
      "Hi, I'm Tim William James, a full-stack developer from Canberra, Australia. My core technologies include TypeScript, React, and AWS.",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#185454",
};

const RootLayout: React.FC<{
  children: React.ReactNode;
}> = ({ children }) => (
  <html
    className={clsx("h-full antialiased", outfit.variable)}
    data-scroll-behavior="smooth"
    lang="en"
  >
    <body className="relative flex min-h-full flex-col">
      <ErrorBoundaryClient>
        <Suspense>
          <AccessibilityProvider />
        </Suspense>
        <SpeedInsights />
        <Analytics />
        <Image
          alt=""
          aria-hidden
          className="aurora-background-image"
          placeholder="blur"
          priority
          quality={75}
          sizes="100vw"
          src={backgroundImage}
        />
        <Navbar />
        <ErrorBoundaryClient>{children}</ErrorBoundaryClient>
        <Footer allowFixed />
      </ErrorBoundaryClient>
    </body>
  </html>
);

export default RootLayout;
