import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ServiceDetail } from "@/components/service-detail";
import { createMetadata } from "@/lib/seo";
import {
  allChildServices,
  childServiceHref,
  serviceBySlug,
  serviceHref,
} from "@/lib/services";

export const dynamicParams = false;

type ChildServicePageParams = { slug: string; child: string };

export function generateStaticParams(): ChildServicePageParams[] {
  return allChildServices.map(({ parent, child }) => ({
    slug: parent.slug,
    child: child.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<ChildServicePageParams>;
}): Promise<Metadata> {
  const { slug, child } = await params;
  const parent = serviceBySlug(slug);
  const service = parent?.children?.find((item) => item.slug === child);

  if (!parent || !service) return {};

  return createMetadata({
    title: `${service.title} | ${parent.title} | Raj Volt Energy Limited`,
    description: service.description,
    path: childServiceHref(parent.slug, service.slug),
  });
}

export default async function ChildServicePage({
  params,
}: {
  params: Promise<ChildServicePageParams>;
}) {
  const { slug, child } = await params;
  const parent = serviceBySlug(slug);
  const service = parent?.children?.find((item) => item.slug === child);

  if (!parent || !service) notFound();

  return (
    <ServiceDetail
      service={service}
      path={childServiceHref(parent.slug, service.slug)}
      parent={{ title: parent.title, href: serviceHref(parent.slug) }}
    />
  );
}
