import Link from "next/link";
import { ArrowRight, BatteryCharging, Gauge, ShieldCheck } from "lucide-react";

import { HeroBackgroundCarousel } from "@/components/hero-background-carousel";
import { HeroTypewriter } from "@/components/hero-typewriter";
import { AboutSection } from "@/components/seo/about-section";
import { CapabilityStrip } from "@/components/seo/capability-strip";
import { ExpertiseSection } from "@/components/seo/expertise-section";
import { FinalCta } from "@/components/seo/final-cta";
import { ServicesSection } from "@/components/seo/services-section";
import { WhyChooseUs } from "@/components/seo/why-choose-us";
import { DomeGallery } from "@/components/dome-gallery";
import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";
import { createMetadata, siteGraphJsonLd } from "@/lib/seo";
import { services } from "@/lib/services";

export const metadata = createMetadata({
  title:
    "Engineering, Industrial Supply & Installation Solutions | Raj Volt Energy Limited",
  description:
    "Raj Volt Energy Limited provides engineering expertise, industrial supply solutions, installation and technical services across LPG and gas systems, power and energy, solar, fire safety, water purification, and industrial infrastructure.",
});

const galleryImages = [
  {
    src: "/images/Services/lpg-reticulation.webp",
    alt: "Industrial LPG reticulation piping and gas distribution network",
  },
  {
    src: "/images/Services/lpg-supply.webp",
    alt: "LPG storage tanks and gas supply infrastructure",
  },
  {
    src: "/images/Services/sngc-supply-manufacturing.webp",
    alt: "Industrial manufacturing and SNGC supply operations",
  },
  {
    src: "/images/Services/installation.webp",
    alt: "Engineers installing mechanical and industrial systems",
  },
  {
    src: "/images/Services/rvel-polycarbonate.webp",
    alt: "Translucent polycarbonate roofing panels on an industrial structure",
  },
  {
    src: "/images/Services/rvel-power-supply.webp",
    alt: "Industrial electrical control panel and power distribution equipment",
  },
  {
    src: "/images/Services/lift.webp",
    alt: "Commercial lift with stainless steel doors and controls",
  },
  {
    src: "/images/Services/generator.webp",
    alt: "Industrial standby power generator installation",
  },
  {
    src: "/images/Services/substation.webp",
    alt: "Electrical substation with transformers and power lines",
  },
  {
    src: "/images/Services/transformer.webp",
    alt: "High-capacity electrical power transformer at a substation",
  },
  {
    src: "/images/Services/rvel-solar-system.webp",
    alt: "Engineer installing solar panels for a solar power system",
  },
  {
    src: "/images/Services/rvel-fire-safety.webp",
    alt: "Industrial fire sprinkler piping and fire protection system",
  },
  {
    src: "/images/Services/rvel-water-purifier.webp",
    alt: "Industrial water purification and filtration system",
  },
];

const heroBackgroundSlides = services.map((service) => ({
  slug: service.slug,
  title: service.title,
  src: service.image.src,
}));

const heroTitle = "Engineering, Industrial Supply & Infrastructure Solutions";

const trustItems = [
  { icon: Gauge, text: "LPG & gas systems" },
  { icon: BatteryCharging, text: "Power & energy solutions" },
  { icon: ShieldCheck, text: "Safety & water systems" },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="bg-navy from-navy via-navy to-navy-dark relative overflow-hidden bg-gradient-to-br text-white">
        <HeroBackgroundCarousel slides={heroBackgroundSlides} />
        <Container className="relative z-10 grid gap-10 py-16 sm:py-20 lg:py-24 xl:grid-cols-[2fr_3fr] xl:items-center">
          <div className="relative z-10">
            <p className="text-brand mb-3 inline-block rounded-full bg-white/10 px-4 py-1 text-xs font-medium tracking-wide uppercase">
              Engineering • Supply • Installation
            </p>
            <HeroTypewriter
              text={heroTitle}
              className="font-heading text-3xl leading-tight font-bold text-white sm:text-4xl lg:text-[2.75rem]"
            />
            <p className="mt-5 max-w-lg text-sm leading-relaxed text-gray-300 sm:text-base">
              Raj Volt Energy Limited delivers integrated engineering,
              industrial supply, and installation support for LPG and gas
              systems, power and energy, solar, fire safety, water purification,
              and industrial infrastructure projects.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg" className="rounded-full">
                <Link href="/services">
                  Explore Our Services
                  <ArrowRight />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="hover:text-navy hover:bg-card rounded-full border-white/30 bg-transparent text-white"
              >
                <Link href="/contact">Contact Us</Link>
              </Button>
            </div>
            <ul className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-gray-300 sm:text-sm">
              {trustItems.map((item) => (
                <li
                  key={item.text}
                  className="inline-flex items-center gap-1.5"
                >
                  <item.icon className="text-brand size-4" />
                  {item.text}
                </li>
              ))}
            </ul>
          </div>
          <div className="relative mx-auto aspect-square w-full max-w-[560px]">
            <DomeGallery
              images={galleryImages}
              fit={0.85}
              fitBasis="min"
              minRadius={260}
              maxRadius={800}
              maxVerticalRotationDeg={20}
              grayscale={false}
              overlayBlurColor="transparent"
            />
          </div>
        </Container>
      </section>

      {/* Capability Strip */}
      <CapabilityStrip />

      {/* Company Introduction */}
      <AboutSection />

      {/* Services */}
      <ServicesSection />

      {/* Why Choose Us */}
      <WhyChooseUs />

      {/* Our Expertise */}
      <ExpertiseSection />

      {/* Final CTA / Contact */}
      <FinalCta />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(siteGraphJsonLd()).replace(/</g, "\\u003c"),
        }}
      />
    </>
  );
}
