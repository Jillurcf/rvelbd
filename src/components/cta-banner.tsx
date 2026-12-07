import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";

export function CtaBanner() {
  return (
    <section className="bg-brand-strong">
      <Container className="flex flex-col items-center gap-6 py-12 text-center sm:flex-row sm:justify-between sm:text-left">
        <div>
          <h2 className="font-heading text-2xl font-semibold text-white">
            Need support for your next project?
          </h2>
          <p className="mt-1 text-sm text-white/90">
            Tell us about your requirements and request a quotation for
            industrial supply, installation, or infrastructure support.
          </p>
        </div>
        <Button
          asChild
          variant="outline"
          size="lg"
          className="hover:text-navy hover:bg-card rounded-full border-white bg-transparent text-white"
        >
          <Link href="/contact">
            Request a Quote
            <ArrowRight />
          </Link>
        </Button>
      </Container>
    </section>
  );
}
