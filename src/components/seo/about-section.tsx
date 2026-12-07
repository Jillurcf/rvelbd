import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  ClipboardCheck,
  Factory,
  HousePlug,
  ShieldCheck,
} from "lucide-react";

import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site";

const highlights = [
  { icon: HousePlug, text: "Engineering and technical expertise" },
  { icon: ClipboardCheck, text: "Industrial supply and installation" },
  { icon: Factory, text: "Infrastructure and energy solutions" },
  { icon: ShieldCheck, text: "Safety-focused project delivery" },
];

export function AboutSection() {
  return (
    <section className="relative overflow-hidden py-16 sm:py-20">
      <div
        aria-hidden
        className="bg-brand/10 pointer-events-none absolute -top-24 -right-24 size-72 rounded-full blur-3xl"
      />
      <div
        aria-hidden
        className="bg-brand-soft pointer-events-none absolute -bottom-32 -left-24 size-80 rounded-full blur-2xl"
      />

      <Container className="relative grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <p className="text-navy bg-brand-soft inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold tracking-wide uppercase">
            <span className="bg-brand size-1.5 rounded-full" />
            About {siteConfig.name}
          </p>

          <h2 className="font-heading text-navy mt-5 text-2xl leading-snug font-semibold sm:text-3xl">
            Engineering-Led Solutions for Industrial &amp; Infrastructure
            Projects
          </h2>
          <div aria-hidden className="bg-brand mt-4 h-1.5 w-16 rounded-full" />

          <p className="text-ink mt-6 text-sm leading-relaxed sm:text-base">
            Raj Volt Energy Limited is an engineering, industrial supply, and
            infrastructure solutions company serving commercial and industrial
            clients. Our work brings together technical expertise, coordinated
            procurement, and installation support across energy, utilities, and
            safety systems.
          </p>
          <p className="text-ink mt-4 text-sm leading-relaxed sm:text-base">
            From LPG and gas systems to power supply, solar, fire safety, water
            purification, and industrial infrastructure, we operate as a single,
            dependable partner for projects that require practical engineering
            and reliable execution. We plan around operational requirements,
            coordinate supplies, and support delivery through handover.
          </p>

          <ul className="mt-7 grid gap-3 sm:grid-cols-2">
            {highlights.map((item) => (
              <li
                key={item.text}
                className="text-navy flex items-center gap-2.5 text-sm font-medium"
              >
                <span className="bg-brand-soft text-brand-strong flex size-7 shrink-0 items-center justify-center rounded-full">
                  <item.icon className="size-4" />
                </span>
                {item.text}
              </li>
            ))}
          </ul>

          <Button asChild size="lg" className="mt-8 rounded-full">
            <Link href="/about">
              More About Us
              <ArrowRight />
            </Link>
          </Button>
        </div>

        <div className="relative mx-auto w-full max-w-xl lg:max-w-none">
          <div
            aria-hidden
            className="bg-brand-soft absolute -right-3 -bottom-3 h-full w-full rounded-3xl sm:-right-4 sm:-bottom-4"
          />
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl shadow-lg">
            <Image
              src="/images/Services/electrical-installation.webp"
              alt="Raj Volt Energy Limited technical team working on electrical and infrastructure systems"
              fill
              sizes="(min-width: 1280px) 576px, (min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>

          <div className="bg-card border-border absolute -bottom-6 left-4 flex items-center gap-3 rounded-2xl border px-4 py-3 shadow-lg sm:left-6 sm:px-5 sm:py-4">
            <span className="bg-brand-strong flex size-10 items-center justify-center rounded-xl text-white">
              <BadgeCheck className="size-5" />
            </span>
            <div>
              <p className="text-navy text-sm leading-tight font-semibold">
                Integrated Project Delivery
              </p>
              <p className="text-ink mt-0.5 text-xs">
                Supply · Installation · Technical Support
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
