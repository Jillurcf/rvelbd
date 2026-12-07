import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BatteryCharging,
  Droplets,
  Factory,
  Flame,
  Gauge,
  Sun,
} from "lucide-react";

import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";
import { serviceBySlug } from "@/lib/services";

function getCapabilityImage(slug: string) {
  const service = serviceBySlug(slug);

  if (!service) {
    throw new Error(`Missing service "${slug}" for the expertise section.`);
  }

  return service.image;
}

const capabilities = [
  {
    icon: Gauge,
    image: getCapabilityImage("lpg-reticulation"),
    title: "LPG & Gas Systems",
    text: "Reticulation planning, LPG supply, and SNGC supply and manufacturing support for industrial and commercial facilities.",
  },
  {
    icon: BatteryCharging,
    image: getCapabilityImage("rvel-power-supply"),
    title: "Power Supply",
    text: "Coordinated power solutions covering lift, generator, substation, and transformer requirements.",
  },
  {
    icon: Sun,
    image: getCapabilityImage("rvel-solar-system"),
    title: "Solar Energy",
    text: "Solar system supply, installation support, and integration planning for commercial and industrial energy needs.",
  },
  {
    icon: Flame,
    image: getCapabilityImage("rvel-fire-safety"),
    title: "Fire Safety",
    text: "Fire safety system supply and installation support focused on safe, coordinated project delivery.",
  },
  {
    icon: Droplets,
    image: getCapabilityImage("rvel-water-purifier"),
    title: "Water Purification",
    text: "Water purification system supply, installation coordination, and commissioning support for facilities.",
  },
  {
    icon: Factory,
    image: getCapabilityImage("installation"),
    title: "Industrial Infrastructure",
    text: "Installation and technical support for industrial systems, polycarbonate solutions, and infrastructure requirements.",
  },
];

export function ExpertiseSection() {
  return (
    <section className="bg-navy relative overflow-hidden py-16 text-white sm:py-20">
      <div
        aria-hidden
        className="bg-brand/15 pointer-events-none absolute -top-32 right-0 size-96 rounded-full blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-40 -left-24 size-96 rounded-full bg-white/5 blur-3xl"
      />

      <Container className="relative">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-brand inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-semibold tracking-wide uppercase">
              <span className="bg-brand size-1.5 rounded-full" />
              Our Expertise
            </p>
            <h2 className="font-heading mt-5 text-2xl leading-snug font-semibold text-white sm:text-3xl">
              Engineering Capabilities Across Critical Systems
            </h2>
            <div
              aria-hidden
              className="bg-brand mt-4 h-1.5 w-16 rounded-full"
            />
            <p className="mt-4 text-sm leading-relaxed text-gray-300 sm:text-base">
              Our expertise spans the systems that keep commercial and
              industrial facilities running — from gas and power infrastructure
              to safety, water treatment, and industrial services.
            </p>
          </div>

          <Button
            asChild
            size="lg"
            variant="outline"
            className="hover:text-navy hover:bg-card w-fit shrink-0 rounded-full border-white/30 bg-transparent text-white"
          >
            <Link href="/services">
              Explore All Services
              <ArrowRight />
            </Link>
          </Button>
        </div>

        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {capabilities.map((capability) => (
            <li
              key={capability.title}
              className="hover:border-brand/40 group overflow-hidden rounded-xl border border-white/10 bg-white/5 transition-colors hover:bg-white/10"
            >
              <div className="relative aspect-[16/9] overflow-hidden">
                <Image
                  src={capability.image.src}
                  alt={capability.image.alt}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                />
              </div>
              <div className="p-6">
                <span className="bg-brand-strong flex size-11 items-center justify-center rounded-lg text-white">
                  <capability.icon className="size-6" />
                </span>
                <h3 className="font-heading mt-4 text-base font-semibold text-white">
                  {capability.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-300">
                  {capability.text}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
