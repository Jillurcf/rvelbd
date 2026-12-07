import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Container } from "@/components/layout/container";
import { ServicesGrid } from "@/components/service-card";
import { Button } from "@/components/ui/button";
import { childServiceHref, serviceBySlug, serviceHref } from "@/lib/services";

function getShowcaseService(slug: string) {
  const service = serviceBySlug(slug);

  if (!service) {
    throw new Error(`Missing service "${slug}" for the homepage showcase.`);
  }

  return service;
}

const featuredService = getShowcaseService("installation");
const showcasedServices = [
  "lpg-reticulation",
  "rvel-power-supply",
  "rvel-solar-system",
  "rvel-fire-safety",
].map(getShowcaseService);

export function ServicesSection() {
  const powerSupply = serviceBySlug("rvel-power-supply");
  const powerChildren = powerSupply?.children ?? [];

  return (
    <section className="bg-brand-soft/40 py-16 sm:py-20">
      <Container>
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <p className="text-navy bg-card inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold tracking-wide uppercase shadow-sm">
            <span className="bg-brand size-1.5 rounded-full" />
            Our Services
          </p>
          <h2 className="font-heading text-navy mt-5 text-2xl font-semibold sm:text-3xl">
            Integrated Industrial &amp; Engineering Services
          </h2>
          <div
            aria-hidden
            className="bg-brand mx-auto mt-4 h-1.5 w-16 rounded-full"
          />
          <p className="text-ink mt-4 text-sm leading-relaxed sm:text-base">
            Nine core service areas covering LPG and gas systems, industrial
            supply, installation, power and energy, solar, fire safety, water
            purification, and infrastructure support.
          </p>
        </div>

        <div className="mb-12 grid grid-cols-2 gap-3 sm:gap-4 lg:auto-rows-[180px] lg:grid-cols-5 xl:auto-rows-[205px]">
          <Link
            href={serviceHref(featuredService.slug)}
            className="group focus-visible:ring-brand-strong focus-visible:ring-offset-background relative col-span-2 aspect-[4/3] overflow-hidden rounded-2xl shadow-lg focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none sm:aspect-[16/10] lg:col-span-3 lg:row-span-2 lg:aspect-auto"
          >
            <Image
              src="/images/Services/electrical-installation.webp"
              alt="Technician working on an electrical installation in an industrial facility"
              fill
              sizes="(min-width: 1024px) 55vw, 100vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
            />
            <span
              aria-hidden="true"
              className="from-navy-dark/90 via-navy-dark/20 absolute inset-0 bg-gradient-to-t to-transparent"
            />
            <span className="absolute inset-x-0 bottom-0 p-4 text-white sm:p-7">
              <span className="text-brand text-[0.7rem] font-semibold tracking-[0.2em] uppercase">
                Featured capability
              </span>
              <span className="font-heading mt-2 block text-lg font-semibold sm:text-2xl">
                Installation &amp; Engineering
              </span>
              <span className="mt-2 hidden max-w-lg text-sm leading-relaxed text-white/85 sm:block">
                Coordinated technical installation support for industrial and
                commercial projects.
              </span>
              <span className="mt-3 inline-flex items-center gap-2 text-sm font-semibold sm:mt-4">
                Explore Installation
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0" />
              </span>
            </span>
          </Link>

          {showcasedServices.map((service) => (
            <Link
              key={service.slug}
              href={serviceHref(service.slug)}
              className="group focus-visible:ring-brand-strong focus-visible:ring-offset-background relative aspect-[4/3] overflow-hidden rounded-xl shadow-sm focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none lg:aspect-auto"
            >
              <Image
                src={service.image.src}
                alt={service.image.alt}
                fill
                sizes="(min-width: 1024px) 20vw, 50vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
              />
              <span
                aria-hidden="true"
                className="from-navy-dark/85 via-navy-dark/15 absolute inset-0 bg-gradient-to-t to-transparent"
              />
              <span className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 p-3 text-left text-sm font-semibold text-white sm:p-4">
                <span className="min-w-0 flex-1 leading-tight">
                  {service.title}
                </span>
                <ArrowRight className="size-4 shrink-0 transition-transform group-hover:translate-x-1 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0" />
              </span>
            </Link>
          ))}
        </div>

        <ServicesGrid />

        {powerChildren.length > 0 && powerSupply ? (
          <section
            aria-labelledby="power-supply-specialisations"
            className="border-navy/10 bg-card mt-12 rounded-2xl border p-6 shadow-sm sm:p-8"
          >
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-brand-strong text-xs font-semibold tracking-[0.25em] uppercase">
                  Under RVEL Power Supply
                </p>
                <h3
                  id="power-supply-specialisations"
                  className="font-heading text-navy mt-2 text-xl font-semibold sm:text-2xl"
                >
                  Power Supply Specialisations
                </h3>
                <p className="text-ink mt-2 max-w-2xl text-sm leading-relaxed">
                  Lift, generator, substation, and transformer support are
                  delivered as dedicated capabilities under the wider RVEL Power
                  Supply offering.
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
                    className="group focus-visible:ring-brand-strong hover:border-brand/40 border-navy/10 bg-brand-soft/30 flex flex-col rounded-xl border transition-all hover:-translate-y-0.5 hover:shadow-md focus-visible:ring-2 focus-visible:outline-none motion-reduce:transform-none motion-reduce:transition-none"
                  >
                    <div className="relative aspect-[16/9] w-full overflow-hidden rounded-t-xl">
                      <Image
                        src={child.image.src}
                        alt={child.image.alt}
                        fill
                        sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                      />
                    </div>
                    <div className="flex flex-1 flex-col p-5">
                      <span className="text-brand-strong bg-card flex size-10 items-center justify-center rounded-lg">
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
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>
        ) : null}

        <div className="mt-12 text-center">
          <Button asChild size="lg" className="rounded-full">
            <Link href="/services">
              View All Services
              <ArrowRight />
            </Link>
          </Button>
        </div>
      </Container>
    </section>
  );
}
