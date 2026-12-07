import type { Metadata, Viewport } from "next";
import { Comfortaa, Mulish } from "next/font/google";
import Script from "next/script";

import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { getSiteUrl, siteConfig } from "@/lib/site";
import { defaultDescription, organizationJsonLd } from "@/lib/seo";
import "./globals.css";
import { GoogleTagManager } from "@next/third-parties/google";

// Muli was retired from Google Fonts — Mulish is its maintained successor.
const mulish = Mulish({
  variable: "--font-muli",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

const comfortaa = Comfortaa({
  variable: "--font-comfortaa",
  subsets: ["latin"],
  display: "swap",
  weight: ["500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title:
    "Engineering, Industrial Supply & Installation Solutions | Raj Volt Energy Limited",
  description: defaultDescription,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title:
      "Engineering, Industrial Supply & Installation Solutions | Raj Volt Energy Limited",
    description: defaultDescription,
    url: getSiteUrl(),
    siteName: siteConfig.legalName,
    locale: "en_US",
    type: "website",
    images: [
      {
        url: new URL(siteConfig.ogImage, siteConfig.url).toString(),
        width: 1200,
        height: 630,
        alt: siteConfig.legalName,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Engineering, Industrial Supply & Installation Solutions | Raj Volt Energy Limited",
    description: defaultDescription,
    images: [new URL(siteConfig.ogImage, siteConfig.url).toString()],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#050d18",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const isProd = process.env.NODE_ENV === "production";

  return (
    <html
      lang="en"
      className={`${mulish.variable} ${comfortaa.variable} antialiased`}
    >
      <body className="bg-background text-foreground flex min-h-screen flex-col font-sans">
        {/* Google AdSense */}
        {isProd && siteConfig.adsenseClient ? (
          <Script
            id="adsense"
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${siteConfig.adsenseClient}`}
            strategy="afterInteractive"
            crossOrigin="anonymous"
          />
        ) : null}

        <Header />

        <main className="flex-1">{children}</main>

        <Footer />

        {/* Organization JSON-LD */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd()).replace(
              /</g,
              "\\u003c",
            ),
          }}
        />

        {/* Google Analytics 4 */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-42JPR854WY"
          strategy="afterInteractive"
        />

        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){window.dataLayer.push(arguments);}
            gtag('js', new Date());

            gtag('config', 'G-42JPR854WY');
          `}
        </Script>

        {/* Google Tag Manager */}
        <GoogleTagManager gtmId="GTM-KJQHMJHS" />
      </body>
    </html>
  );
}
