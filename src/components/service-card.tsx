import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

import {
  Card,
  CardContent,
  CardDescription,
  CardTitle,
} from "@/components/ui/card";
import {
  serviceHref,
  services,
  type ChildService,
  type Service,
} from "@/lib/services";
import { cn } from "@/lib/utils";

type ServiceCardItem = Service | ChildService;

export function ServiceCard({
  service,
  href,
  className,
}: {
  service: ServiceCardItem;
  href?: string;
  className?: string;
}) {
  const Icon = service.icon;
  const to = href ?? serviceHref(service.slug);
  const childCount =
    "children" in service ? (service.children?.length ?? 0) : 0;

  return (
    <Link
      href={to}
      aria-label={`Learn more about ${service.title}`}
      className={cn(
        "group focus-visible:ring-brand-strong block h-full rounded-xl focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none",
        className,
      )}
    >
      <Card className="bg-card flex h-full flex-col p-2 transition-all duration-200 group-hover:-translate-y-1 group-hover:shadow-lg motion-reduce:transform-none motion-reduce:transition-none">
        <div className="relative overflow-hidden rounded-lg">
          <Image
            src={service.image.src}
            alt={service.image.alt}
            width={400}
            height={240}
            sizes="(min-width: 1280px) 400px, (min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw"
            className="h-44 w-full rounded-lg object-cover transition-transform duration-300 group-hover:scale-105 motion-reduce:transform-none motion-reduce:transition-none"
          />
          {childCount > 0 ? (
            <span className="bg-navy text-brand absolute top-3 left-3 rounded-full px-3 py-1 text-[0.7rem] font-semibold tracking-wide uppercase">
              {childCount} Specialisations
            </span>
          ) : null}
        </div>
        <CardContent className="flex flex-1 flex-col gap-3 pt-2">
          <span className="bg-brand-soft text-brand-strong flex size-11 items-center justify-center rounded-lg">
            <Icon className="size-6" />
          </span>
          <CardTitle className="text-navy text-lg">{service.title}</CardTitle>
          <CardDescription className="text-ink flex-1 leading-relaxed">
            {service.short}
          </CardDescription>
          <span className="border-brand/20 bg-brand-soft text-brand-strong group-hover:bg-brand-strong mt-1 inline-flex w-fit items-center gap-1 rounded-full border px-3 py-1.5 text-xs font-semibold transition-all group-hover:gap-2 group-hover:text-white">
            Learn More
            <ArrowRight className="size-3.5" />
          </span>
        </CardContent>
      </Card>
    </Link>
  );
}

export function ServicesGrid({ limit }: { limit?: number }) {
  const items = typeof limit === "number" ? services.slice(0, limit) : services;

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((service) => (
        <ServiceCard key={service.slug} service={service} />
      ))}
    </div>
  );
}
