import Image from "next/image";
import { ChevronDown } from "lucide-react";

import { Container } from "@/components/layout/container";
import { faqJsonLd } from "@/lib/seo";

type FaqItem = { question: string; answer: string };

const faqItems: FaqItem[] = [
  {
    question: "Which services does Raj Volt Energy Limited provide?",
    answer:
      "Our services include LPG reticulation and supply, SNGC supply and manufacturing, installation, polycarbonate, power supply, solar systems, fire safety, and water purification.",
  },
  {
    question: "What comes under RVEL Power Supply?",
    answer:
      "RVEL Power Supply covers lift, generator, substation, and transformer requirements.",
  },
  {
    question: "How do you support LPG reticulation projects?",
    answer:
      "Support can include system planning, component supply, installation coordination, and testing or commissioning assistance as defined by the project scope.",
  },
  {
    question: "Can I enquire about solar, fire safety, or water purification?",
    answer:
      "Yes. These are listed services. Select the service on the contact form and share the requirements for your project.",
  },
  {
    question: "What information should I include in an enquiry?",
    answer:
      "Include the service you need, your project location, and any relevant scope or technical requirements. Our team can then review the enquiry.",
  },
  {
    question: "Can you confirm service availability for my project location?",
    answer:
      "Share the project location and scope through the contact form. Our team will confirm whether the requested work can be supported.",
  },
];

export function FaqSection() {
  return (
    <section className="py-16">
      <Container>
        <div className="mb-10 text-center">
          <h2 className="font-heading text-navy text-2xl font-semibold sm:text-3xl">
            Frequently Asked Questions
          </h2>
        </div>
        <div className="grid items-start gap-8 lg:grid-cols-2 lg:gap-12">
          <div className="ring-navy/10 relative overflow-hidden rounded-2xl shadow-sm ring-1 lg:sticky lg:top-24">
            <Image
              src="/images/home/FAQ.webp"
              alt="Frequently asked questions about Raj Volt Energy Limited services"
              width={800}
              height={960}
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="h-64 w-full object-cover sm:h-80 lg:h-full lg:min-h-[32rem]"
            />
            <div
              aria-hidden="true"
              className="from-brand/25 pointer-events-none absolute inset-0 bg-gradient-to-t to-transparent"
            />
          </div>
          <div className="space-y-3">
            {faqItems.map((item) => (
              <details
                key={item.question}
                className="group bg-card rounded-xl border shadow-sm"
              >
                <summary className="text-navy font-heading flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-sm font-semibold sm:text-base [&::-webkit-details-marker]:hidden">
                  {item.question}
                  <ChevronDown className="text-brand-strong size-5 shrink-0 transition-transform group-open:rotate-180" />
                </summary>
                <div className="text-ink border-t px-5 py-4 text-sm leading-relaxed">
                  {item.answer}
                </div>
              </details>
            ))}
          </div>
        </div>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(faqJsonLd(faqItems)).replace(
              /</g,
              "\\u003c",
            ),
          }}
        />
      </Container>
    </section>
  );
}
