import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  MessageCircle,
} from "lucide-react";

import { Container } from "@/components/layout/container";
import { PageHeader } from "@/components/layout/page-header";
import type { BreadcrumbItem } from "@/components/layout/breadcrumbs";
import { CtaBanner } from "@/components/cta-banner";
import { ServiceCard } from "@/components/service-card";
import { Button } from "@/components/ui/button";
import { breadcrumbJsonLd, serviceSchemaJsonLd } from "@/lib/seo";
import { siteConfig } from "@/lib/site";
import {
  childServiceHref,
  serviceHref,
  type ChildService,
  type ServiceBase,
} from "@/lib/services";

const defaultIncluded = [
  "Site assessment and scope discussion",
  "Supply and coordination support aligned to requirements",
  "Professional installation and technical support",
  "Handover support in line with project scope",
];

const defaultWhyChoose = [
  "Engineering-led approach to industrial and infrastructure projects.",
  "Coordinated delivery across supply, installation, and support services.",
  "Clear communication from planning through execution.",
];

const defaultProcess = [
  "Share your requirements through the contact form, call, or WhatsApp.",
  "We review scope, site needs, and technical considerations.",
  "We provide a clear quotation and delivery plan.",
  "Work is completed with coordination and handover support as agreed.",
];

export function ServiceDetail({
  service,
  path,
  parent,
  subServices,
  image,
}: {
  service: ServiceBase;
  path?: string;
  parent?: { title: string; href: string };
  subServices?: ChildService[];
  image?: { src: string; alt: string };
}) {
  const Icon = service.icon;
  const included = service.included ?? defaultIncluded;
  const whyChoose = service.whyChoose ?? defaultWhyChoose;
  const hero = image ?? service.image;
  const currentPath = path ?? serviceHref(service.slug);

  const breadcrumbs: BreadcrumbItem[] = [
    { label: "Home", href: "/" },
    { label: "Our Services", href: "/services" },
  ];

  if (parent) {
    breadcrumbs.push({ label: parent.title, href: parent.href });
  }

  breadcrumbs.push({ label: service.title });

  return (
    <>
      <PageHeader
        title={service.title}
        description={service.description}
        breadcrumbs={breadcrumbs}
      />

      <Container className="pt-0 pb-16 sm:py-16">
        <div className="relative left-1/2 mb-12 aspect-[2/1] w-screen max-w-none -translate-x-1/2 overflow-hidden rounded-none shadow-sm sm:static sm:left-auto sm:w-full sm:translate-x-0 sm:rounded-xl">
          <Image
            src={hero.src}
            alt={hero.alt}
            fill
            preload
            sizes="(min-width: 1152px) 1152px, 100vw"
            className="object-cover"
          />
        </div>

        <div className="grid gap-10 lg:grid-cols-[2fr_1fr]">
          <div>
            <h2 className="font-heading text-navy text-xl font-semibold">
              What&apos;s Included
            </h2>
            <ul className="mt-4 space-y-3">
              {included.map((point) => (
                <li
                  key={point}
                  className="text-ink flex items-start gap-3 text-sm"
                >
                  <CheckCircle2 className="text-brand-strong mt-0.5 size-5 shrink-0" />
                  {point}
                </li>
              ))}
            </ul>

            <h2 className="font-heading text-navy mt-10 text-xl font-semibold">
              Our Process
            </h2>
            <ol className="mt-4 space-y-3">
              {defaultProcess.map((step, index) => (
                <li
                  key={step}
                  className="text-ink flex items-start gap-3 text-sm"
                >
                  <span className="bg-brand-strong flex size-6 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white">
                    {index + 1}
                  </span>
                  {step}
                </li>
              ))}
            </ol>

            <h2 className="font-heading text-navy mt-10 text-xl font-semibold">
              Why Choose Raj Volt Energy Limited for {service.title}
            </h2>
            <ul className="mt-4 space-y-3">
              {whyChoose.map((point) => (
                <li
                  key={point}
                  className="text-ink flex items-start gap-3 text-sm"
                >
                  <CheckCircle2 className="text-brand-strong mt-0.5 size-5 shrink-0" />
                  {point}
                </li>
              ))}
            </ul>

            <div className="mt-10">
              <Button asChild>
                <Link href="/contact">
                  Request a Quote
                  <ArrowRight />
                </Link>
              </Button>
            </div>
          </div>

          <aside className="bg-brand-soft/60 h-fit rounded-xl border p-6">
            <span className="bg-brand-strong flex size-12 items-center justify-center rounded-lg text-white">
              <Icon className="size-6" />
            </span>
            <p className="font-heading text-navy mt-4 text-sm font-semibold">
              Talk to our team
            </p>
            <p className="text-ink mt-1 text-xs leading-relaxed">
              Not sure if this service is right for your project? Call or
              message us and describe what you need — we&apos;ll advise honestly
              before quoting.
            </p>
            <div className="mt-4 space-y-3">
              <Button asChild variant="outline" className="w-full">
                <Link href="/contact">Contact Us</Link>
              </Button>
              <Button
                asChild
                variant="outline"
                className="border-navy/30 text-navy hover:border-brand-strong hover:text-brand-strong w-full"
              >
                <a
                  href={siteConfig.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle />
                  WhatsApp Us
                </a>
              </Button>
            </div>

            {parent ? (
              <div className="border-navy/10 mt-5 border-t pt-4">
                <p className="text-ink text-[0.7rem] font-semibold tracking-wide uppercase">
                  Part of
                </p>
                <Link
                  href={parent.href}
                  className="text-navy hover:text-brand-strong mt-1 inline-flex items-center gap-1.5 text-sm font-semibold"
                >
                  <ArrowLeft className="size-4" />
                  {parent.title}
                </Link>
              </div>
            ) : null}
          </aside>
        </div>

        {subServices?.length ? (
          <section
            aria-labelledby="specialisations"
            className="border-navy/10 mt-16 border-t pt-12"
          >
            <p className="text-brand-strong text-xs font-semibold tracking-[0.25em] uppercase">
              Under {service.title}
            </p>
            <h2
              id="specialisations"
              className="font-heading text-navy mt-2 text-2xl font-semibold sm:text-3xl"
            >
              Our Specialisations
            </h2>
            <p className="text-ink mt-3 max-w-2xl text-sm leading-relaxed sm:text-base">
              Explore the specialist services delivered as part of{" "}
              {service.title}. Each is a dedicated capability within the wider
              power supply offering.
            </p>
            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              {subServices.map((child) => (
                <ServiceCard
                  key={child.slug}
                  service={child}
                  href={childServiceHref(service.slug, child.slug)}
                />
              ))}
            </div>
          </section>
        ) : null}
      </Container>

      <CtaBanner />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            serviceSchemaJsonLd({
              slug: service.slug,
              title: service.title,
              description: service.description,
              path: currentPath,
            }),
          ).replace(/</g, "\\u003c"),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbJsonLd(
              breadcrumbs.map((crumb) => ({
                name: crumb.label,
                path: crumb.href ?? currentPath,
              })),
            ),
          ).replace(/</g, "\\u003c"),
        }}
      />
    </>
  );
}
