import type { Metadata } from "next";
import { PricingClient } from "@/components/PricingClient";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Indicative starting prices for Website Development, AI & n8n Automation, Python Development, and Data Analytics by Vignesh P.",
  openGraph: {
    title: "Pricing | Vignesh P – Technology & Automation Solutions",
    description:
      "Transparent starting estimates and custom project quotes tailored to your requirements.",
    url: "/pricing",
  },
};

export default function PricingPage() {
  return <PricingClient />;
}
