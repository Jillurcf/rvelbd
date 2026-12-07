import Link from "next/link";
import {
  ArrowRight,
  Building2,
  FileCheck,
  MessageCircle,
  Users,
} from "lucide-react";

import { Container } from "@/components/layout/container";
import { PageHeader } from "@/components/layout/page-header";
import { Button } from "@/components/ui/button";
import { breadcrumbJsonLd, createMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

export const metadata = createMetadata({
  title: "Our Team | Raj Volt Energy Limited",
  description:
    "Meet the people supporting Raj Volt Energy Limited's engineering, industrial supply, and installation services.",
  path: "/our-team",
});

const roles = [
  {
    icon: Users,
    title: "Project Coordination",
    text: "We coordinate project requirements, supply needs, and site activities with clear communication.",
  },
  {
    icon: FileCheck,
    title: "Technical Support",
    text: "We support installation and technical coordination in line with project requirements and applicable standards.",
  },
  {
    icon: Building2,
    title: "Site Coordination",
    text: "We coordinate site activities, safety considerations, and handover requirements with project teams.",
  },
];

export default function OurTeamPage() {
  return (
    <>
      <PageHeader
        title="Our Team"
        description="Learn how Raj Volt Energy Limited coordinates engineering, industrial supply, and installation enquiries."
        breadcrumb="Who we are"
      />
      <section className="py-16">
        <Container>
          <p className="text-ink mx-auto max-w-3xl text-center text-sm leading-relaxed sm:text-base">
            Raj Volt Energy Limited supports engineering, supply, and
            installation requirements through project coordination and clear
            communication with clients and site teams.
          </p>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {roles.map((role) => (
              <div
                key={role.title}
                className="bg-brand-soft/60 rounded-xl border p-6"
              >
                <role.icon className="text-brand-strong size-8" />
                <h2 className="font-heading text-navy mt-4 text-lg font-semibold">
                  {role.title}
                </h2>
                <p className="text-ink mt-2 text-sm leading-relaxed">
                  {role.text}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-brand-strong">
        <Container className="flex flex-col items-center gap-6 py-14 text-center text-white">
          <h2 className="font-heading text-2xl font-semibold sm:text-3xl">
            Want to work with our team?
          </h2>
          <div className="flex flex-wrap justify-center gap-3">
            <Button
              asChild
              size="lg"
              className="text-navy bg-card hover:bg-card/90"
            >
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
          __html: JSON.stringify(
            breadcrumbJsonLd([
              { name: "Home", path: "/" },
              { name: "Our Team", path: "/our-team" },
            ]),
          ).replace(/</g, "\\u003c"),
        }}
      />
    </>
  );
}
