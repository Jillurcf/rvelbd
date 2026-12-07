import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle2, MessageCircle } from "lucide-react";

import { Container } from "@/components/layout/container";
import { PageHeader } from "@/components/layout/page-header";
import { Button } from "@/components/ui/button";
import { aboutPageJsonLd, breadcrumbJsonLd, createMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

export const metadata = createMetadata({
  title: "About Us | Raj Volt Energy Limited",
  description:
    "Learn about Raj Volt Energy Limited — an engineering, industrial supply, installation, and infrastructure solutions company.",
  path: "/about",
});

const values = [
  {
    title: "Engineering Focus",
    text: "We approach each project with technical care and practical planning.",
  },
  {
    title: "Reliability",
    text: "We prioritize dependable coordination across supply and installation activities.",
  },
  {
    title: "Safety",
    text: "We support safe work practices aligned with project and site requirements.",
  },
  {
    title: "Clear Communication",
    text: "We keep clients informed through each stage of delivery.",
  },
  {
    title: "Quality Delivery",
    text: "We aim for consistent execution that meets agreed project expectations.",
  },
];

const companyFacts = [
  { label: "Company", value: "Raj Volt Energy Limited" },
  {
    label: "Focus",
    value:
      "Engineering, industrial supply, installation, and infrastructure solutions",
  },
  { label: "Headquarters", value: siteConfig.address },
  {
    label: "Core Areas",
    value:
      "LPG and gas systems, power supply, solar, fire safety, and water purification support",
  },
  {
    label: "Service Approach",
    value: "Coordinated supply, technical support, and installation services",
  },
  {
    label: "Business Details",
    value: "Company and certification details available upon request",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        title="About Raj Volt Energy Limited"
        description="Engineering, industrial supply, installation, and infrastructure solutions delivered with technical focus and accountability."
      />
      <Container className="py-16">
        <Image
          src="/images/Services/electrical-installation.webp"
          alt="Technician working on an industrial electrical control panel"
          width={1600}
          height={450}
          preload
          sizes="(min-width: 1280px) 1280px, 100vw"
          className="mb-12 w-full rounded-xl object-cover shadow-sm"
        />

        <div className="mx-auto mt-16 max-w-3xl text-center">
          <h2 className="font-heading text-navy text-2xl font-semibold">
            Our Approach
          </h2>
          <p className="text-ink mt-4 text-sm leading-relaxed sm:text-base">
            Raj Volt Energy Limited provides engineering-led support across
            industrial supply, installation, and infrastructure solutions. We
            work with clients to understand technical requirements, coordinate
            deliverables, and support implementation through practical,
            well-managed execution.
          </p>
          <p className="text-ink mt-4 text-sm leading-relaxed sm:text-base">
            Our services are structured to support commercial and industrial
            projects where reliable sourcing, technical coordination, and safe
            installation practices are essential. We focus on clear
            communication, responsible delivery, and solutions aligned to
            project scope.
          </p>
        </div>

        <div className="mt-16">
          <h2 className="font-heading text-navy text-center text-2xl font-semibold">
            Company Facts
          </h2>
          <Image
            src="/images/About Us/Corporate_Citysc_pe Services_Ecosystem.webp"
            alt="Raj Volt Energy Limited corporate services ecosystem"
            width={1254}
            height={1254}
            sizes="(min-width: 512px) 512px, calc(100vw - 2rem)"
            className="mx-auto mt-6 w-full max-w-lg rounded-xl object-contain shadow-sm"
          />
          <dl className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {companyFacts.map((fact) => (
              <div
                key={fact.label}
                className="bg-card rounded-xl border p-5 shadow-sm"
              >
                <dt className="text-brand-strong text-xs font-semibold tracking-wide uppercase">
                  {fact.label}
                </dt>
                <dd className="text-navy mt-1 text-sm font-medium">
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="bg-card mt-16 rounded-xl border p-6 shadow-sm sm:p-8">
          <h2 className="font-heading text-navy text-center text-xl font-semibold">
            Our Mission
          </h2>
          <p className="text-ink mx-auto mt-3 max-w-2xl text-center text-sm leading-relaxed sm:text-base">
            To deliver dependable engineering, industrial supply, and
            installation support through practical solutions, coordinated
            execution, and a focus on safety and quality.
          </p>
        </div>

        <div className="mt-16">
          <h2 className="font-heading text-navy text-center text-2xl font-semibold">
            Our Values
          </h2>
          <Image
            src="/images/About Us/Trusted_Team_Se_urity_Shield.webp"
            alt="Raj Volt Energy Limited safety and reliability values"
            width={1254}
            height={1254}
            sizes="(min-width: 512px) 512px, calc(100vw - 2rem)"
            className="mx-auto mt-6 w-full max-w-lg rounded-xl object-contain shadow-sm"
          />
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {values.map((value) => (
              <li key={value.title} className="bg-brand-soft/60 rounded-lg p-5">
                <CheckCircle2 className="text-brand-strong size-6" />
                <p className="text-navy mt-3 text-sm font-semibold">
                  {value.title}
                </p>
                <p className="text-ink mt-1 text-xs leading-relaxed">
                  {value.text}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </Container>

      <section className="bg-navy-dark text-white">
        <Container className="flex flex-col items-center gap-6 py-14 text-center">
          <h2 className="font-heading text-2xl font-semibold text-white sm:text-3xl">
            Ready to Work With Us?
          </h2>
          <div className="flex flex-wrap justify-center gap-3">
            <Button asChild size="lg">
              <Link href="/contact">
                Request a Quote
                <ArrowRight />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="hover:text-navy hover:bg-card rounded-full border-white/30 bg-transparent text-white"
            >
              <a
                href={siteConfig.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle />
                Chat on WhatsApp
              </a>
            </Button>
          </div>
        </Container>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(aboutPageJsonLd()).replace(/</g, "\\u003c"),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbJsonLd([
              { name: "Home", path: "/" },
              { name: "About Us", path: "/about" },
            ]),
          ).replace(/</g, "\\u003c"),
        }}
      />
    </>
  );
}
