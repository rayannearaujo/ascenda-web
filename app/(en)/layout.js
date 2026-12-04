import "../globals.css";
import { Topo, Pilula, Rodape } from "@/components/Chrome";
import { site } from "@/lib/site";
import Analytics from "@/components/Analytics";

export const metadata = {
  metadataBase: new URL(site.url),
  title: { default: "Ascenda Web — Shopify CRO audits, stores and custom tools", template: "%s | Ascenda Web" },
  description: "Conversion rate optimization for Shopify stores and websites: CRO audits, store improvements and custom tools, with every change tracked in GA4.",
  openGraph: { type: "website", locale: "en_US", siteName: "Ascenda Web" },
};

export const viewport = { themeColor: "#F2F5F9" };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Ascenda Web",
  "@id": `${site.url}/#empresa`,
  url: `${site.url}/en`,
  telephone: "+353 85 854 1312",
  email: site.emailEn,
  areaServed: ["IE", "GB", "US", "CA", "AU", "BR"],
  availableLanguage: ["English", "Portuguese"],
  sameAs: [site.instagram],
  founder: { "@type": "Person", name: "Rayanne Araújo" },
  knowsAbout: ["Conversion rate optimization", "Shopify", "CRO audit", "GA4", "Microsoft Clarity", "Landing pages", "n8n automation"],
};

export default function EnLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Analytics />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <Topo lang="en" />
        <main>{children}</main>
        <Rodape lang="en" />
        <Pilula lang="en" />
      </body>
    </html>
  );
}
