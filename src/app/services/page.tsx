import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { CtaBanner } from "@/components/cta-banner";
import { Container } from "@/components/layout/container";
import { PageHeader } from "@/components/layout/page-header";
import { ServicesGrid } from "@/components/service-card";
import { breadcrumbJsonLd, createMetadata } from "@/lib/seo";
import { childServiceHref, serviceBySlug, serviceHref } from "@/lib/services";

export const metadata = createMetadata({
  title: "Our Services | Raj Volt Energy Limited",
  description:
    "Explore services from Raj Volt Energy Limited: LPG reticulation and supply, SNG supply and manufacturing, installation, RVEL power supply, solar, fire safety, and RVEL land scaping solutions.",
  path: "/services",
});

const breadcrumbs = [{ label: "Home", href: "/" }, { label: "Our Services" }];

export default function ServicesPage() {
  const powerSupply = serviceBySlug("rvel-power-supply");
  const powerChildren = powerSupply?.children ?? [];

  return (
    <>
      <PageHeader
        title="Our Services"
        description="Raj Volt Energy Limited provides engineering, industrial supply, installation, and infrastructure solutions across gas systems, power supply, solar, fire safety, and water treatment applications."
        breadcrumbs={breadcrumbs}
      />

      <section className="py-16">
        <Container>
          <ServicesGrid />

          {powerChildren.length > 0 && powerSupply ? (
            <section
              aria-labelledby="power-supply-specialisations"
              className="bg-brand-soft/40 border-navy/10 mt-16 rounded-2xl border p-6 sm:p-8"
            >
              <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="text-brand-strong text-xs font-semibold tracking-[0.25em] uppercase">
                    Under RVEL Power Supply
                  </p>
                  <h2
                    id="power-supply-specialisations"
                    className="font-heading text-navy mt-2 text-2xl font-semibold"
                  >
                    Power Supply Specialisations
                  </h2>
                  <p className="text-ink mt-2 max-w-2xl text-sm leading-relaxed">
                    Lift, generator, substation, and transformer support are
                    delivered as dedicated capabilities under RVEL Power Supply.
                  </p>
                </div>
                <Link
                  href={serviceHref(powerSupply.slug)}
                  className="text-navy hover:text-brand-strong inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold"
                >
                  View RVEL Power Supply
                  <ArrowRight className="size-4" />
                </Link>
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {powerChildren.map((child) => {
                  const Icon = child.icon;

                  return (
                    <Link
                      key={child.slug}
                      href={childServiceHref(powerSupply.slug, child.slug)}
                      className="group hover:border-brand/40 focus-visible:ring-brand-strong bg-card flex flex-col rounded-xl border p-5 transition-all hover:-translate-y-0.5 hover:shadow-md focus-visible:ring-2 focus-visible:outline-none motion-reduce:transform-none motion-reduce:transition-none"
                    >
                      <span className="bg-brand-soft text-brand-strong flex size-10 items-center justify-center rounded-lg">
                        <Icon className="size-5" />
                      </span>
                      <p className="font-heading text-navy mt-3 text-base font-semibold">
                        {child.title}
                      </p>
                      <p className="text-ink mt-1 flex-1 text-xs leading-relaxed">
                        {child.short}
                      </p>
                      <span className="text-brand-strong mt-3 inline-flex items-center gap-1 text-xs font-semibold transition-all group-hover:gap-2">
                        Learn More
                        <ArrowRight className="size-3.5" />
                      </span>
                    </Link>
                  );
                })}
              </div>
            </section>
          ) : null}

          <div className="mt-12 text-center">
            <p className="text-ink text-sm">
              Need support outside the listed services?{" "}
              <Link
                href="/contact"
                className="text-brand-strong hover:text-navy"
              >
                Contact us to discuss your requirements.
              </Link>
            </p>
          </div>
        </Container>
      </section>

      <CtaBanner />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbJsonLd([
              { name: "Home", path: "/" },
              { name: "Our Services", path: "/services" },
            ]),
          ).replace(/</g, "\\u003c"),
        }}
      />
    </>
  );
}
