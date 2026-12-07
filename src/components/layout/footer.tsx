import Link from "next/link";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";

import { Container } from "@/components/layout/container";
import { SiteLogo } from "@/components/layout/site-logo";
import {
  footerContactItems,
  footerLegalLinks,
  footerQuickLinks,
  serviceNavItems,
  socialLinks,
} from "@/lib/nav";
import { siteConfig } from "@/lib/site";

export function Footer() {
  return (
    <footer className="bg-navy-dark text-gray-300">
      <Container className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-4">
          <div className="[&_img]:bg-brand-soft [&_img]:p-0.5 [&_span]:text-white">
            <SiteLogo />
          </div>
          <p className="text-sm leading-relaxed">
            {siteConfig.name} delivers engineering, industrial supply,
            installation, and infrastructure solutions across LPG and gas
            systems, power and energy, solar, fire safety, water purification,
            and industrial applications.
          </p>
          {socialLinks.length > 0 ? (
            <ul className="flex flex-wrap gap-3">
              {socialLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-brand text-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          ) : null}
        </div>

        <div>
          <p className="font-heading mb-4 text-sm tracking-wide text-white">
            Quick Links
          </p>
          <ul className="space-y-2 text-sm">
            {footerQuickLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-brand">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="font-heading mb-4 text-sm tracking-wide text-white">
            Services
          </p>
          <ul className="space-y-1.5 text-sm">
            {serviceNavItems.map((service) => (
              <li key={service.slug}>
                <Link href={service.href} className="hover:text-brand">
                  {service.title}
                </Link>
                {service.children?.length ? (
                  <ul className="mt-1 ml-2 space-y-1 border-l border-white/10 pl-2">
                    {service.children.map((child) => (
                      <li key={child.slug}>
                        <Link
                          href={child.href}
                          className="hover:text-brand text-xs text-gray-400"
                        >
                          {child.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="font-heading mb-4 text-sm tracking-wide text-white">
            Contact
          </p>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-2">
              <Phone className="text-brand mt-0.5 size-4 shrink-0" />
              <a
                href={footerContactItems.phone.href}
                className="hover:text-brand"
              >
                {footerContactItems.phone.label}
              </a>
            </li>
            <li className="flex items-start gap-2">
              <MessageCircle className="text-brand mt-0.5 size-4 shrink-0" />
              <a
                href={footerContactItems.whatsapp.href}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-brand"
              >
                {footerContactItems.whatsapp.label}
              </a>
            </li>
            <li className="flex items-start gap-2">
              <Mail className="text-brand mt-0.5 size-4 shrink-0" />
              <a
                href={footerContactItems.email.href}
                className="hover:text-brand"
              >
                {footerContactItems.email.label}
              </a>
            </li>
            <li className="flex items-start gap-2">
              <MapPin className="text-brand mt-0.5 size-4 shrink-0" />
              <a
                href={footerContactItems.address.href}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-brand"
              >
                {footerContactItems.address.label}
              </a>
            </li>
          </ul>
        </div>
      </Container>

      <div className="border-t border-white/10">
        <Container className="flex flex-col items-center justify-between gap-3 py-5 text-xs text-gray-400 sm:flex-row">
          <p>
            &copy; {new Date().getFullYear()} {siteConfig.legalName}. All rights
            reserved.
          </p>
          <ul className="flex flex-wrap items-center gap-x-4 gap-y-1">
            {footerLegalLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-brand">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </div>
    </footer>
  );
}
