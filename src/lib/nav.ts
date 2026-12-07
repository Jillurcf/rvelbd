import { serviceHref, services, childServiceHref } from "@/lib/services";
import { siteConfig } from "@/lib/site";

export type NavLink = {
  href: string;
  label: string;
};

export const mainNavLinks: NavLink[] = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Services" },
  { href: "/contact", label: "Contact Us" },
];

export const footerQuickLinks: NavLink[] = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Services" },
  { href: "/our-team", label: "Our Team" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact Us" },
];

export const footerLegalLinks: NavLink[] = [
  { href: "/privacy-policy", label: "Privacy Policy" },
  { href: "/terms-and-conditions", label: "Terms & Conditions" },
  { href: "/refund-policy", label: "Refund Policy" },
];

export type ServiceNavItem = {
  slug: string;
  title: string;
  href: string;
  children?: { slug: string; title: string; href: string }[];
};

export const serviceNavItems: ServiceNavItem[] = services.map((service) => ({
  slug: service.slug,
  title: service.title,
  href: serviceHref(service.slug),
  children: service.children?.map((child) => ({
    slug: child.slug,
    title: child.title,
    href: childServiceHref(service.slug, child.slug),
  })),
}));

export const footerContactItems = {
  phone: { label: siteConfig.phone, href: siteConfig.telUrl },
  whatsapp: { label: siteConfig.whatsapp, href: siteConfig.whatsappUrl },
  email: { label: siteConfig.email, href: siteConfig.emailHref },
  address: { label: siteConfig.address, href: siteConfig.mapUrl },
} as const;

export const socialLinks: { label: string; href: string }[] = [];
