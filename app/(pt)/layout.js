import "../globals.css";
import { Topo, Pilula, Rodape } from "@/components/Chrome";
import { site } from "@/lib/site";
import Analytics from "@/components/Analytics";

export const metadata = {
  metadataBase: new URL(site.url),
  title: { default: "Criação de sites, lojas virtuais e sistemas em Fortaleza | Ascenda Web", template: "%s | Ascenda Web" },
  description: "Criação de sites, lojas virtuais, sistemas sob medida e automações em Fortaleza, com atendimento em todo o Brasil. Cada projeto sai medindo contatos e vendas.",
  openGraph: { type: "website", locale: "pt_BR", siteName: "Ascenda Web" },
  alternates: { canonical: "/", languages: { "pt-BR": "/", en: "/en", "x-default": "/" } },
};

export const viewport = { themeColor: "#F2F5F9" };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Ascenda Web",
  url: site.url,
  "@id": `${site.url}/#empresa`,
  telephone: "+55 85 99771-2771",
  email: site.email,
  image: `${site.url}/opengraph-image.png`,
  description: "Criação de sites, lojas virtuais, sistemas sob medida, automações e diagnóstico de conversão.",
  address: { "@type": "PostalAddress", addressLocality: "Fortaleza", addressRegion: "CE", addressCountry: "BR" },
  areaServed: ["BR", "IE"],
  sameAs: [site.instagram],
  founder: { "@type": "Person", name: "Rayanne Araújo" },
  knowsAbout: ["Criação de sites", "Landing pages", "Shopify", "WordPress", "Otimização de conversão", "GA4", "Automação com n8n"],
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>
        <Analytics />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <Topo lang="pt" />
        <main>{children}</main>
        <Rodape lang="pt" />
        <Pilula lang="pt" />
      </body>
    </html>
  );
}
