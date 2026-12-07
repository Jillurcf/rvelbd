import Image from "next/image";
import { ClipboardCheck, MessageCircle, Truck, Wrench } from "lucide-react";

import { Container } from "@/components/layout/container";

const features = [
  {
    icon: ClipboardCheck,
    image: {
      src: "/images/Services/installation.webp",
      alt: "Engineers installing mechanical systems at an industrial site",
    },
    title: "Professional Service Approach",
    text: "We work in a structured way, from understanding scope and technical requirements through planning, coordination, and delivery.",
  },
  {
    icon: Wrench,
    image: {
      src: "/images/Services/rvel-power-supply.webp",
      alt: "Electrical power equipment prepared for an engineering project",
    },
    title: "Technical Solutions",
    text: "Practical engineering and technical support shaped around the demands of industrial, commercial, and infrastructure projects.",
  },
  {
    icon: Truck,
    image: {
      src: "/images/Services/lpg-supply.webp",
      alt: "LPG storage and supply equipment for industrial customers",
    },
    title: "Supply & Installation Capabilities",
    text: "Coordinated supply of materials and equipment alongside installation support, so project teams work with one accountable partner.",
  },
  {
    icon: MessageCircle,
    image: {
      src: "/images/Contact Us/contact-desk.webp",
      alt: "Customer support desk ready to assist with project inquiries",
    },
    title: "Customer-Focused Service",
    text: "Clear communication, responsive coordination, and a service approach built around your site, schedule, and operational priorities.",
  },
];

export function WhyChooseUs() {
  return (
    <section className="py-16 sm:py-20">
      <Container>
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <p className="text-navy bg-brand-soft inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold tracking-wide uppercase">
            <span className="bg-brand size-1.5 rounded-full" />
            Why Choose Us
          </p>
          <h2 className="font-heading text-navy mt-5 text-2xl font-semibold sm:text-3xl">
            A Practical Partner for Industrial &amp; Engineering Delivery
          </h2>
          <div
            aria-hidden
            className="bg-brand mx-auto mt-4 h-1.5 w-16 rounded-full"
          />
          <p className="text-ink mt-4 text-sm leading-relaxed sm:text-base">
            We focus on the fundamentals that matter in industrial and
            infrastructure work: technical clarity, coordinated supply,
            dependable installation, and responsive communication.
          </p>
        </div>

        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <li
              key={feature.title}
              className="bg-brand-soft/60 group flex flex-col overflow-hidden rounded-xl border transition-all hover:-translate-y-0.5 hover:shadow-md motion-reduce:transform-none motion-reduce:transition-none"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <Image
                  src={feature.image.src}
                  alt={feature.image.alt}
                  fill
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                />
              </div>
              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <span className="bg-brand-strong flex size-11 shrink-0 items-center justify-center rounded-lg text-white">
                  <feature.icon className="size-6" />
                </span>
                <h3 className="text-navy font-heading mt-4 text-base font-semibold">
                  {feature.title}
                </h3>
                <p className="text-ink mt-1.5 text-sm leading-relaxed">
                  {feature.text}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
