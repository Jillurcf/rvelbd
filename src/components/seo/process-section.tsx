import Image from "next/image";
import { ClipboardList, FileCheck2, Home, Wrench } from "lucide-react";

import { Container } from "@/components/layout/container";

const steps = [
  {
    icon: ClipboardList,
    title: "Request a Free Quote",
    text: "Share your project or service needs via the form, call, or WhatsApp.",
  },
  {
    icon: Home,
    title: "Free Site Visit & Assessment",
    text: "Our team visits, assesses the scope, and confirms a transparent quote.",
  },
  {
    icon: FileCheck2,
    title: "Approval & Scheduling",
    text: "Once approved, we schedule the work around your availability.",
  },
  {
    icon: Wrench,
    title: "Professional Execution & Handover",
    text: "Our technicians complete the work to spec, with a final walkthrough before handover.",
  },
];

export function ProcessSection() {
  return (
    <section className="py-16">
      <Container>
        <div className="mb-6 text-center">
          <h2 className="font-heading text-navy text-2xl font-semibold sm:text-3xl">
            How It Works
          </h2>
        </div>
        <div className="ring-navy/10 relative mx-auto mb-10 max-w-4xl overflow-hidden rounded-2xl shadow-sm ring-1">
          <Image
            src="/images/home/How_it_works.webp"
            alt="Raj Volt Energy Limited team during a project site assessment"
            width={1200}
            height={480}
            sizes="(min-width: 1024px) 896px, (min-width: 640px) 100vw, calc(100vw - 2rem)"
            className="h-52 w-full object-cover sm:h-72"
          />
          <div
            aria-hidden="true"
            className="from-brand/25 pointer-events-none absolute inset-0 bg-gradient-to-t to-transparent"
          />
        </div>
        <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <li
              key={step.title}
              className="bg-card relative rounded-xl border p-6 shadow-sm"
            >
              <span className="text-brand-strong font-heading text-xs font-bold tracking-wider">
                Step {index + 1}
              </span>
              <span className="bg-brand-soft text-brand-strong mt-3 flex size-11 items-center justify-center rounded-lg">
                <step.icon className="size-6" />
              </span>
              <h3 className="text-navy font-heading mt-4 text-base font-semibold">
                {step.title}
              </h3>
              <p className="text-ink mt-1.5 text-sm leading-relaxed">
                {step.text}
              </p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
