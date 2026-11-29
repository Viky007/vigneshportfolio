import type { Metadata } from "next";
import { SITE_CONFIG } from "@/data/site";
import { HomeClient } from "@/components/HomeClient";

export const metadata: Metadata = {
  title: `${SITE_CONFIG.fullBrandTitle} | ${SITE_CONFIG.tagline}`,
  description: SITE_CONFIG.description,
  openGraph: {
    title: `${SITE_CONFIG.fullBrandTitle} | ${SITE_CONFIG.tagline}`,
    description: SITE_CONFIG.description,
    url: "/",
  },
};

export default function HomePage() {
  return <HomeClient />;
}
