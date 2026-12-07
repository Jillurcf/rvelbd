import Image from "next/image";
import Link from "next/link";

const brandName = "Raj Volt Energy Ltd";

export function SiteLogo() {
  return (
    <Link
      href="/"
      className="flex items-center gap-3"
      aria-label={`${brandName} — Home`}
    >
      <Image
        src="/images/logo/rvel_logo.webp"
        alt={`${brandName} logo`}
        width={48}
        height={48}
        sizes="64px"
        loading="eager"
        className="h-12 w-12 shrink-0 rounded-md object-contain"
      />
      <span className="font-heading text-navy text-sm leading-tight font-extrabold sm:text-base">
        {brandName}
      </span>
    </Link>
  );
}
