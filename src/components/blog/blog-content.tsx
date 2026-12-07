import Link from "next/link";

import { Container } from "@/components/layout/container";

export default function BlogContent() {
  return (
    <section className="py-16">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-heading text-navy text-2xl font-semibold">
            Insights are being prepared
          </h2>
          <p className="text-ink mt-3 text-sm leading-relaxed sm:text-base">
            For current information about our services, explore the service
            pages or contact our team.
          </p>
          <Link
            href="/services"
            className="text-brand-strong mt-5 inline-flex font-medium underline underline-offset-4"
          >
            Explore our services
          </Link>
        </div>
      </Container>
    </section>
  );
}
