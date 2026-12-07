import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";

import { ContactForm } from "@/components/contact-form";
import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site";

export function FinalCta() {
  return (
    <section className="bg-brand-soft/40 py-16 sm:py-20">
      <Container className="grid items-start gap-10 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <p className="text-navy bg-card inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold tracking-wide uppercase shadow-sm">
            <span className="bg-brand size-1.5 rounded-full" />
            Contact Us
          </p>
          <h2 className="font-heading text-navy mt-5 text-2xl font-semibold sm:text-3xl">
            Discuss Your Project Requirements
          </h2>
          <div aria-hidden className="bg-brand mt-4 h-1.5 w-16 rounded-full" />
          <p className="text-ink mt-5 text-sm leading-relaxed sm:text-base">
            Tell us about your scope, site, or technical requirements. Our team
            will review the details and respond with practical support for
            industrial supply, installation, and infrastructure solutions.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg" className="rounded-full">
              <Link href="/contact">
                Contact Us
                <ArrowRight />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-navy/30 text-navy hover:border-brand-strong hover:text-brand-strong rounded-full"
            >
              <a href={siteConfig.telUrl}>
                <Phone />
                Call Our Team
              </a>
            </Button>
          </div>
          <p className="text-ink mt-6 text-sm">
            Prefer to browse first?{" "}
            <Link
              href="/services"
              className="text-brand-strong hover:text-navy"
            >
              Explore our services
            </Link>{" "}
            or{" "}
            <Link href="/about" className="text-brand-strong hover:text-navy">
              learn about our company
            </Link>
            .
          </p>
          <p className="text-ink mt-2 text-sm">
            Prefer WhatsApp?{" "}
            <a
              href={siteConfig.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-brand-strong hover:text-navy"
            >
              Chat with our team
            </a>
            .
          </p>
        </div>
        <ContactForm />
      </Container>
    </section>
  );
}
