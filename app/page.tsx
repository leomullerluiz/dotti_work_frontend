import type { Metadata } from "next";
import { WebMcpTools } from "@/components/agents/WebMcpTools";
import { HomeLandingPage } from "@/components/landing/HomeLandingPage";
import { HomeJsonLd } from "@/components/seo/HomeJsonLd";
import { SITE_DESCRIPTION, SITE_TITLE } from "@/data/site";

export const metadata: Metadata = {
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  alternates: {
    canonical: "/",
    types: {
      "text/markdown": "/index.md",
    },
  },
};

export const dynamic = "force-static";

export default function Home() {
  return (
    <>
      <HomeJsonLd />
      <HomeLandingPage />
      <WebMcpTools />
    </>
  );
}
