import type { Metadata } from "next";
import { getSiteUrl, siteConfig } from "@/lib/site";

type PageMeta = {
  /** Full SEO title tag, e.g. "LPG Reticulation | Raj Volt Energy Limited". */
  title: string;
  description: string;
  path?: string;
  ogImage?: string;
  /** Explicit per-page robots directives, e.g. `{ index: false, follow: true }`. */
  robots?: Metadata["robots"];
  /** Convenience flag: emits `<meta name="robots" content="noindex, follow" />`. */
  noIndex?: boolean;
};

export const defaultDescription =
  "Raj Volt Energy Limited delivers engineering expertise, industrial supply solutions, installation and technical services, power and energy solutions, and safety and infrastructure solutions.";

export function createMetadata({
  title,
  description,
  path = "/",
  ogImage,
  robots: robotsDirective,
  noIndex = false,
}: PageMeta): Metadata {
  const url = getSiteUrl(path);
  const image = new URL(ogImage ?? siteConfig.ogImage, getSiteUrl()).toString();

  return {
    title,
    description,
    metadataBase: new URL(getSiteUrl()),
    alternates: { canonical: url },
    robots:
      robotsDirective ?? (noIndex ? { index: false, follow: true } : undefined),
    openGraph: {
      title,
      description,
      url,
      siteName: siteConfig.legalName,
      type: "website",
      locale: "en_US",
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: `${siteConfig.legalName} — ${title}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}

type JsonLd = Record<string, unknown>;

/**
 * Canonical entity identifiers. Every schema across the site references these
 * so search engines resolve one business identity instead of duplicates.
 */
const organizationId = `${getSiteUrl()}#organization`;
const localBusinessId = `${getSiteUrl()}#localbusiness`;

export function businessAddressJsonLd() {
  return {
    "@type": "PostalAddress",
    streetAddress: "113 Hazaribagh",
    addressLocality: "Dhaka",
    postalCode: "1209",
    addressCountry: "BD",
  };
}

function businessContactPoint() {
  return {
    "@type": "ContactPoint",
    telephone: siteConfig.phoneRaw,
    contactType: "customer service",
    email: siteConfig.email,
    areaServed: "Bangladesh",
  };
}

function organizationNode(): JsonLd {
  return {
    "@type": "Organization",
    "@id": organizationId,
    name: siteConfig.legalName,
    url: getSiteUrl(),
    logo: `${siteConfig.url}/images/logo/rvel_logo.webp`,
    image: new URL(siteConfig.ogImage, siteConfig.url).toString(),
    address: businessAddressJsonLd(),
    contactPoint: businessContactPoint(),
  };
}

export function organizationJsonLd(): JsonLd {
  return {
    "@context": "https://schema.org",
    ...organizationNode(),
  };
}

function generalContractorNode(): JsonLd {
  return {
    "@type": ["LocalBusiness", "GeneralContractor"],
    "@id": localBusinessId,
    name: siteConfig.legalName,
    url: getSiteUrl(),
    image: new URL(siteConfig.ogImage, siteConfig.url).toString(),
    telephone: siteConfig.phoneRaw,
    email: siteConfig.email,
    address: businessAddressJsonLd(),
    areaServed: "Bangladesh",
    parentOrganization: { "@id": organizationId },
  };
}

export function generalContractorJsonLd(): JsonLd {
  return {
    "@context": "https://schema.org",
    ...generalContractorNode(),
  };
}

/**
 * About page entity graph. AboutPage is linked to the GeneralContractor
 * (LocalBusiness) node so search engines resolve one business identity.
 */
export function aboutPageJsonLd(): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: "About Raj Volt Energy Limited",
    url: getSiteUrl("/about"),
    description:
      "Learn about Raj Volt Energy Limited — a provider of engineering, industrial supply, installation, and infrastructure solutions for energy and utilities applications.",
    mainEntity: generalContractorNode(),
  };
}

function websiteNode(): JsonLd {
  return {
    "@type": "WebSite",
    "@id": `${getSiteUrl()}#website`,
    name: siteConfig.name,
    url: getSiteUrl(),
    inLanguage: "en",
    publisher: { "@id": organizationId },
  };
}

/**
 * Homepage entity graph. Organization, LocalBusiness/GeneralContractor and
 * WebSite are connected through shared @id references so search engines treat
 * them as one business identity.
 */
export function siteGraphJsonLd(): JsonLd {
  return {
    "@context": "https://schema.org",
    "@graph": [organizationNode(), generalContractorNode(), websiteNode()],
  };
}

export function breadcrumbJsonLd(
  items: { name: string; path: string }[],
): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: getSiteUrl(item.path),
    })),
  };
}

export function faqJsonLd(
  items: { question: string; answer: string }[],
): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function serviceSchemaJsonLd(service: {
  slug: string;
  title: string;
  description: string;
  path?: string;
}): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: service.title,
    name: service.title,
    description: service.description,
    url: getSiteUrl(service.path ?? `/services/${service.slug}`),
    provider: {
      "@id": localBusinessId,
      "@type": ["LocalBusiness", "GeneralContractor"],
      name: siteConfig.legalName,
      url: getSiteUrl(),
    },
    areaServed: "Bangladesh",
  };
}
