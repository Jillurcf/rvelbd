export const siteConfig = {
  name: "Raj Volt Energy Limited",
  legalName: "Raj Volt Energy Limited",
  tagline:
    "Engineering, industrial supply, installation, and infrastructure solutions for energy and utilities applications.",
  url:
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ??
    "https://rvelbd.com",
  phone: "+880 1841-949410",
  phoneRaw: "+8801841949410",
  telUrl: "tel:+8801841949410",
  whatsapp: "+880 1841-949410",
  whatsappRaw: "+8801841949410",
  whatsappUrl: "https://wa.me/8801841949410",
  // Alias kept for backward compatibility; matches whatsappUrl.
  whatsappMobileUrl: "https://wa.me/8801841949410",
  email: "rvel@gmail.com",
  emailHref: "mailto:rvel@gmail.com",
  address: "113 Hazaribagh Dhaka -1209",
  mapUrl:
    "https://www.google.com/maps/search/?api=1&query=113%20Hazaribagh%2C%20Dhaka%201209",
  mapsEmbedUrl:
    "https://maps.google.com/maps?q=113%20Hazaribagh%2C%20Dhaka%201209&output=embed",
  ogImage: "/images/og-image.jpg",
  adsenseClient: "ca-pub-3498544422186445",
} as const;

export function getSiteUrl(path = "/"): string {
  const normalizedPath = path.replace(/^\/+|\/+$/g, "");
  return normalizedPath
    ? `${siteConfig.url}/${normalizedPath}/`
    : `${siteConfig.url}/`;
}

export type SiteConfig = typeof siteConfig;
