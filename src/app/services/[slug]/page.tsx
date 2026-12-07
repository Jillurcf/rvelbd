import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ServiceDetail } from "@/components/service-detail";
import { createMetadata } from "@/lib/seo";
import { serviceBySlug, serviceHref, services } from "@/lib/services";

export const dynamicParams = false;

type ServicePageParams = { slug: string };

export function generateStaticParams(): ServicePageParams[] {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<ServicePageParams>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = serviceBySlug(slug);

  if (!service) return {};

  return createMetadata({
    title: `${service.title} | Raj Volt Energy Limited`,
    description: service.description,
    path: serviceHref(service.slug),
  });
}

export default async function ServicePage({
  params,
}: {
  params: Promise<ServicePageParams>;
}) {
  const { slug } = await params;
  const service = serviceBySlug(slug);

  if (!service) notFound();

  return (
    <ServiceDetail
      service={service}
      path={serviceHref(service.slug)}
      subServices={service.children}
    />
  );
}
