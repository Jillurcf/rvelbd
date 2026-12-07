import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import Image from "next/image";

import { ContactForm } from "@/components/contact-form";
import { ContactInfoCard } from "@/components/contact-info-card";
import { PageHeader } from "@/components/layout/page-header";
import {
  breadcrumbJsonLd,
  businessAddressJsonLd,
  createMetadata,
} from "@/lib/seo";
import { getSiteUrl, siteConfig } from "@/lib/site";

export const metadata = createMetadata({
  title: "Contact Us | Raj Volt Energy Limited",
  description:
    "Contact Raj Volt Energy Limited to discuss engineering, industrial supply, installation, and infrastructure solutions. Request a quote or speak with our team.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHeader
        title="Contact Us"
        description="Discuss your project requirements with Raj Volt Energy Limited. Our team can support enquiries across industrial supply, installation, power, and safety solutions."
      />
      <section className="py-16">
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
          <Image
            src="/images/Services/electrical-installation.webp"
            alt="Technician working on an industrial electrical panel"
            width={1600}
            height={498}
            preload
            sizes="(min-width: 1152px) 1152px, 100vw"
            className="mb-12 h-auto w-full rounded-xl object-cover shadow-sm"
          />
          <div className="grid gap-8 lg:grid-cols-12 lg:items-start lg:gap-10">
            <div className="space-y-6 lg:col-span-5">
              <div>
                <p className="text-brand-strong text-xs font-semibold tracking-wide uppercase">
                  Business Enquiries
                </p>
                <h2 className="font-heading text-navy mt-2 text-2xl font-semibold">
                  Let&apos;s plan the right solution for your site
                </h2>
                <p className="text-ink mt-3 text-sm leading-relaxed">
                  Share your service requirement, project scope, or technical
                  need. We&apos;ll review your enquiry and respond using the
                  contact details listed on this page.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3 lg:grid-cols-1 lg:gap-4">
                <ContactInfoCard
                  icon={MapPin}
                  title="Address"
                  link={siteConfig.mapUrl}
                  linkLabel={siteConfig.address}
                  hint="Open in Google Maps"
                />
                <ContactInfoCard
                  icon={Phone}
                  title="Phone"
                  link={siteConfig.telUrl}
                  linkLabel={siteConfig.phone}
                  hint="Call our team during business hours"
                />
                <ContactInfoCard
                  icon={MessageCircle}
                  title="WhatsApp"
                  link={siteConfig.whatsappUrl}
                  linkLabel={siteConfig.whatsapp}
                  hint="Chat on WhatsApp"
                />
                <ContactInfoCard
                  icon={Mail}
                  title="Email"
                  link={siteConfig.emailHref}
                  linkLabel={siteConfig.email}
                  hint="Email us about your enquiry"
                />
              </div>

              <div className="overflow-hidden rounded-xl border shadow-sm">
                <iframe
                  src={siteConfig.mapsEmbedUrl}
                  title="Raj Volt Energy Limited — 113 Hazaribagh, Dhaka 1209"
                  width="100%"
                  height="300"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>

            <div className="lg:col-span-7">
              <ContactForm />
              <Image
                src="/images/About Us/Trusted_Team_Se_urity_Shield.webp"
                alt="Illustration of an industrial team with safety and quality symbols"
                width={512}
                height={512}
                sizes="(min-width: 1024px) 672px, 100vw"
                className="mt-8 w-full rounded-xl object-contain shadow-sm"
              />
            </div>
          </div>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ContactPage",
            name: "Contact Raj Volt Energy Limited",
            url: getSiteUrl("/contact"),
            description:
              "Contact Raj Volt Energy Limited to discuss engineering, industrial supply, installation, and infrastructure solutions.",
            mainEntity: {
              "@type": "LocalBusiness",
              "@id": `${getSiteUrl()}#localbusiness`,
              name: siteConfig.legalName,
              telephone: siteConfig.phoneRaw,
              email: siteConfig.email,
              address: businessAddressJsonLd(),
            },
          }).replace(/</g, "\\u003c"),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbJsonLd([
              { name: "Home", path: "/" },
              { name: "Contact Us", path: "/contact" },
            ]),
          ).replace(/</g, "\\u003c"),
        }}
      />
    </>
  );
}
