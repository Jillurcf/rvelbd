import { BadgeCheck, MessageCircle, Truck, Wrench } from "lucide-react";

import { Container } from "@/components/layout/container";

const capabilities = [
  {
    icon: BadgeCheck,
    title: "Engineering-led delivery",
    text: "Technical planning and project support",
  },
  {
    icon: Truck,
    title: "Industrial supply",
    text: "Coordinated sourcing and materials",
  },
  {
    icon: Wrench,
    title: "Installation & commissioning",
    text: "On-site execution and handover support",
  },
  {
    icon: MessageCircle,
    title: "Customer-focused service",
    text: "Clear communication from scope to delivery",
  },
];

export function CapabilityStrip() {
  return (
    <section className="bg-navy-dark border-y border-white/10 text-white">
      <Container className="grid gap-6 py-10 sm:grid-cols-2 lg:grid-cols-4">
        {capabilities.map((capability) => (
          <div key={capability.title} className="flex items-start gap-3">
            <span className="bg-brand-soft text-brand-strong flex size-10 shrink-0 items-center justify-center rounded-lg">
              <capability.icon className="size-5" />
            </span>
            <div>
              <p className="text-sm font-semibold text-white">
                {capability.title}
              </p>
              <p className="mt-0.5 text-xs leading-relaxed text-gray-400">
                {capability.text}
              </p>
            </div>
          </div>
        ))}
      </Container>
    </section>
  );
}
