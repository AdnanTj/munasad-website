import { company } from "@/content/company";
import { siteUrl } from "@/lib/site-url";

/** Structured data so search engines can show the company's name, logo, phones and offices. */
export function OrganizationJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: company.name,
    alternateName: company.shortName,
    url: siteUrl,
    logo: `${siteUrl}/brand/logo.png`,
    email: company.email,
    telephone: company.phones.map((p) => p.tel),
    description: company.description,
    identifier: company.rcNumber,
    areaServed: ["Nigeria", "West Africa"],
    contactPoint: company.phones.map((p) => ({
      "@type": "ContactPoint",
      telephone: p.tel,
      contactType: "sales",
      areaServed: "NG",
      availableLanguage: ["English", "Hausa"],
    })),
    location: company.offices.map((o) => ({
      "@type": "Place",
      name: `${company.shortName} — ${o.label}`,
      address: {
        "@type": "PostalAddress",
        streetAddress: o.address,
        addressLocality: o.city,
        addressCountry: "NG",
      },
      hasMap: o.mapUrl,
    })),
  };
  return (
    <script
      type="application/ld+json"
      // JSON.stringify output is safe here except for "<", which is escaped to avoid closing the script tag.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\u003c") }}
    />
  );
}
