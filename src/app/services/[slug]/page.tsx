import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SERVICES, getServiceBySlug } from "@/data/services";
import { ServiceDetailClient } from "@/components/ServiceDetailClient";
import { DataAnalyticsServicePage } from "@/components/DataAnalyticsServicePage";

export function generateStaticParams() {
  return SERVICES.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) {
    return { title: "Service Not Found" };
  }
  return {
    title: service.title,
    description: service.shortDescription,
    openGraph: {
      title: `${service.title} | Vignesh P`,
      description: service.fullDescription,
      url: `/services/${service.slug}`,
    },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) {
    notFound();
  }

  if (service.slug === "data-analytics") {
    return <DataAnalyticsServicePage />;
  }

  return <ServiceDetailClient service={service} />;
}

