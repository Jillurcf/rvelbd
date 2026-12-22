import Image from "next/image";
import Link from "next/link";

import { Container } from "@/components/layout/container";
import { services } from "@/lib/services";

export function CapabilityStrip() {
  return (
    <section className="bg-navy-dark border-y border-white/10 text-white">
      <Container className="grid gap-6 py-10 sm:grid-cols-2 lg:grid-cols-4">
        {services.map((service) => (
          <Link
            key={service.slug}
            href={`/services/${service.slug}`}
            className="flex items-center gap-3"
          >
            <span className="relative flex size-10 shrink-0 overflow-hidden rounded-lg">
              <Image
                src={service.image.src}
                alt={service.image.alt}
                fill
                className="object-cover"
                sizes="40px"
              />
            </span>
            <p className="text-sm font-semibold text-white">{service.title}</p>
          </Link>
        ))}
      </Container>
    </section>
  );
}
