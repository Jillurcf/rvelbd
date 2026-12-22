"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  ChevronDown,
  ChevronRight,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
} from "lucide-react";

import { Container } from "@/components/layout/container";
import { SiteLogo } from "@/components/layout/site-logo";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { mainNavLinks, serviceNavItems } from "@/lib/nav";
import { siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";

function TopBar() {
  return (
    <div className="bg-navy text-white">
      <Container className="hidden justify-end gap-6 py-2 text-xs sm:flex">
        <a
          href={siteConfig.telUrl}
          className="hover:text-brand inline-flex items-center gap-1.5"
        >
          <Phone className="text-brand size-3.5" />
          {siteConfig.phone}
        </a>
        <a
          href={siteConfig.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-brand inline-flex items-center gap-1.5"
        >
          <MessageCircle className="text-brand size-3.5" />
          {siteConfig.whatsapp}
        </a>
        <a
          href={siteConfig.emailHref}
          className="hover:text-brand inline-flex items-center gap-1.5"
        >
          <Mail className="text-brand size-3.5" />
          {siteConfig.email}
        </a>
        <a
          href={siteConfig.mapUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-brand inline-flex items-center gap-1.5"
        >
          <MapPin className="text-brand size-3.5" />
          {siteConfig.address}
        </a>
      </Container>
    </div>
  );
}

function DesktopServicesMenu() {
  const pathname = usePathname();

  return (
    <div className="bg-popover w-[22rem] rounded-lg border p-2 shadow-lg">
      <ul className="space-y-0.5">
        {serviceNavItems.map((service) => {
          const hasChildren = !!service.children?.length;
          return (
            <li
              key={service.slug}
              className={cn(hasChildren && "group/item relative")}
            >
              <div className="flex items-stretch">
                <Link
                  href={service.href}
                  aria-current={pathname === service.href ? "page" : undefined}
                  className="hover:bg-accent hover:text-navy flex-1 rounded-md px-3 py-2 text-sm text-gray-700"
                >
                  {service.title}
                </Link>
                {hasChildren ? (
                  <span className="group-hover/item:text-navy flex items-center px-2 text-gray-500">
                    <ChevronRight className="size-4" />
                  </span>
                ) : null}
              </div>
              {hasChildren ? (
                <div className="invisible absolute top-0 right-full z-50 translate-y-1 pr-2 opacity-0 transition-all group-focus-within/item:visible group-focus-within/item:translate-y-0 group-focus-within/item:opacity-100 group-hover/item:visible group-hover/item:translate-y-0 group-hover/item:opacity-100 motion-reduce:transform-none motion-reduce:transition-none xl:right-auto xl:left-full xl:pr-0 xl:pl-2">
                  <ul className="bg-popover w-56 rounded-lg border p-2 shadow-lg">
                    {service.children!.map((child) => (
                      <li key={child.slug}>
                        <Link
                          href={child.href}
                          aria-current={
                            pathname === child.href ? "page" : undefined
                          }
                          className="hover:bg-accent hover:text-navy block rounded-md px-3 py-2 text-sm text-gray-700"
                        >
                          {child.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function DesktopNav() {
  const pathname = usePathname();

  return (
    <nav
      className="hidden items-center gap-1 lg:flex"
      aria-label="Main navigation"
    >
      {mainNavLinks.map((link) => {
        const isServices = link.href === "/services";
        const isActive =
          link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);

        if (!isServices) {
          return (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "rounded-md px-3 py-2 text-sm font-medium transition-colors",
                isActive
                  ? "text-brand-strong"
                  : "hover:text-brand-strong text-gray-600",
              )}
              aria-current={pathname === link.href ? "page" : undefined}
            >
              {link.label}
            </Link>
          );
        }

        return (
          <div key={link.href} className="group relative">
            <Link
              href={link.href}
              className={cn(
                "inline-flex items-center gap-1 rounded-md px-3 py-2 text-sm font-medium transition-colors",
                isActive
                  ? "text-brand-strong"
                  : "hover:text-brand-strong text-gray-600",
              )}
              aria-current={pathname === link.href ? "page" : undefined}
            >
              {link.label}
              <ChevronDown className="size-4 transition-transform group-focus-within:rotate-180 group-hover:rotate-180" />
            </Link>
            <div className="invisible absolute top-full left-0 z-40 translate-y-1 pt-2 opacity-0 transition-all group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 motion-reduce:transform-none motion-reduce:transition-none">
              <DesktopServicesMenu />
            </div>
          </div>
        );
      })}
    </nav>
  );
}

function MobileServices({ onNavigate }: { onNavigate: () => void }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(pathname.startsWith("/services"));
  const [openChild, setOpenChild] = useState<string | null>(
    "rvel-power-supply",
  );

  return (
    <div>
      <div className="flex items-center">
        <Link
          href="/services"
          onClick={onNavigate}
          className={cn(
            "flex-1 rounded-md px-3 py-2.5 text-sm font-medium",
            pathname.startsWith("/services")
              ? "text-brand-strong"
              : "text-gray-700",
          )}
          aria-current={pathname === "/services" ? "page" : undefined}
        >
          Services
        </Link>
        <button
          type="button"
          aria-label={open ? "Collapse services" : "Expand services"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="hover:text-navy rounded-md p-2 text-gray-500"
        >
          <ChevronDown
            className={cn("size-4 transition-transform", open && "rotate-180")}
          />
        </button>
      </div>
      {open ? (
        <div className="ml-3 border-l pl-3">
          {serviceNavItems.map((service) => {
            const hasChildren = !!service.children?.length;
            const childOpen = openChild === service.slug;
            return (
              <div key={service.slug}>
                <div className="flex items-center">
                  <Link
                    href={service.href}
                    onClick={onNavigate}
                    aria-current={
                      pathname === service.href ? "page" : undefined
                    }
                    className={cn(
                      "hover:text-brand-strong flex-1 rounded-md px-3 py-2 text-sm",
                      pathname === service.href
                        ? "text-brand-strong"
                        : "text-gray-600",
                    )}
                  >
                    {service.title}
                  </Link>
                  {hasChildren ? (
                    <button
                      type="button"
                      aria-label={
                        childOpen
                          ? `Collapse ${service.title}`
                          : `Expand ${service.title}`
                      }
                      aria-expanded={childOpen}
                      onClick={() =>
                        setOpenChild(childOpen ? null : service.slug)
                      }
                      className="hover:text-navy rounded-md p-2 text-gray-500"
                    >
                      <ChevronDown
                        className={cn(
                          "size-4 transition-transform",
                          childOpen && "rotate-180",
                        )}
                      />
                    </button>
                  ) : null}
                </div>
                {hasChildren && childOpen ? (
                  <div className="border-navy/10 ml-3 space-y-0.5 border-l pl-3">
                    {service.children!.map((child) => (
                      <Link
                        key={child.slug}
                        href={child.href}
                        onClick={onNavigate}
                        aria-current={
                          pathname === child.href ? "page" : undefined
                        }
                        className={cn(
                          "hover:text-brand-strong block rounded-md px-2 py-1.5 text-xs",
                          pathname === child.href
                            ? "text-brand-strong"
                            : "text-gray-500",
                        )}
                      >
                        {child.title}
                      </Link>
                    ))}
                  </div>
                ) : null}
              </div>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}

function MobileNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <div className="lg:hidden">
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger asChild>
          <Button variant="ghost" size="icon-lg" aria-label="Open menu">
            <Menu />
          </Button>
        </SheetTrigger>
        <SheetContent side="right" className="bg-card w-80">
          <SheetHeader>
            <SheetTitle className="sr-only">Navigation</SheetTitle>
          </SheetHeader>
          <div className="flex flex-col overflow-y-auto px-4 pb-8">
            {mainNavLinks.map((link) => {
              if (link.href === "/services") {
                return (
                  <MobileServices
                    key={link.href}
                    onNavigate={() => setOpen(false)}
                  />
                );
              }
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "block rounded-md px-3 py-2.5 text-sm font-medium",
                    isActive ? "text-brand-strong" : "text-gray-700",
                  )}
                  aria-current={pathname === link.href ? "page" : undefined}
                >
                  {link.label}
                </Link>
              );
            })}
            <div className="mt-6">
              <Button asChild className="w-full">
                <Link href="/contact" onClick={() => setOpen(false)}>
                  Request a Quote
                </Link>
              </Button>
            </div>
            <div className="mt-6 space-y-2 text-sm text-gray-600">
              <a
                href={siteConfig.emailHref}
                className="hover:text-brand-strong block"
              >
                {siteConfig.email}
              </a>
              <a
                href={siteConfig.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-brand-strong block"
              >
                {siteConfig.whatsapp}
              </a>
            </div>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}

export function Header() {
  return (
    <header className="bg-card/95 sticky top-0 z-40 border-b backdrop-blur">
      <TopBar />
      <div className="border-t border-white/10 py-3">
        <Container className="flex items-center justify-between gap-4">
          <SiteLogo />
          <DesktopNav />
          <div className="flex items-center gap-2">
            <Button asChild className="hidden rounded-full lg:inline-flex">
              <Link href="/contact">Request a Quote</Link>
            </Button>
            <MobileNav />
          </div>
        </Container>
      </div>
    </header>
  );
}
