import BlogContent from "@/components/blog/blog-content";
import { CtaBanner } from "@/components/cta-banner";
import { PageHeader } from "@/components/layout/page-header";
import { breadcrumbJsonLd, createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Insights | Raj Volt Energy Limited",
  description:
    "Company updates and practical resources from Raj Volt Energy Limited. For current information about our services, contact our team.",
  path: "/blog",
});

export default function BlogPage() {
  return (
    <>
      <PageHeader
        title="Industry Insights"
        description="Our resource library is being prepared. Contact us for current information about our services."
        breadcrumb="Insights"
      />
      <BlogContent />
      <CtaBanner />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbJsonLd([
              { name: "Home", path: "/" },
              { name: "Insights", path: "/blog" },
            ]),
          ).replace(/</g, "\\u003c"),
        }}
      />
    </>
  );
}
