import type { Metadata } from "next";
import { ServicesClient } from "@/components/ServicesClient";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore Website Development, AI & Machine Learning Solutions, AI Automation & n8n, Python Development, and Data Analytics by Vignesh P.",
  openGraph: {
    title: "Services | Vignesh P – Technology & Automation Solutions",
    description:
      "Custom websites, computer vision AI, n8n workflow automation, Python development, and data analytics tailored for your business.",
    url: "/services",
  },
};

export default function ServicesPage() {
  return <ServicesClient />;
}
