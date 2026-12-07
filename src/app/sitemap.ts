import type { MetadataRoute } from "next";
import { posts } from "@/lib/blog";
import { allChildServices, services } from "@/lib/services";
import { getSiteUrl } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticRoutes = [
    "/",
    "/about",
    "/services",
    "/our-team",
    "/blog",
    "/contact",
    "/privacy-policy",
    "/terms-and-conditions",
    "/refund-policy",
  ];

  return [
    ...staticRoutes.map((path) => ({
      url: getSiteUrl(path),
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: path === "/" ? 1 : 0.7,
    })),

    ...services.map((service) => ({
      url: getSiteUrl(`/services/${service.slug}`),
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),

    ...allChildServices.map(({ parent, child }) => ({
      url: getSiteUrl(`/services/${parent.slug}/${child.slug}`),
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),

    ...posts.map((post) => ({
      url: getSiteUrl(`/blog/${post.slug}`),
      lastModified: new Date(post.date),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
