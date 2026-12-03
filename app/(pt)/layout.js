import "../globals.css";
import { Topo, Pilula, Rodape } from "@/components/Chrome";
import { site } from "@/lib/site";

export const metadata = {
  metadataBase: new URL(site.url),
  title: { default: "Ascenda Web — Sites, sistemas e apps sob medida que geram resultado", template: "%s | Ascenda Web" },
  description: "Sites, landing pages, lojas, sistemas e apps sob medida, com velocidade, rastreamento, mapa de calor e conversão medidos desde o primeiro dia. Fortaleza, atendimento em todo o Brasil.",
  openGraph: { type: "website", locale: "pt_BR", siteName: "Ascenda Web" },
  alternates: { canonical: "/", languages: { "pt-BR": "/", en: "/en", "x-default": "/" } },
};

export const viewport = { themeColor: "#F2F5F9" };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Ascenda Web",
  url: site.url,
  telephone: "+55 85 99771-2771",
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
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <Topo lang="pt" />
        <main>{children}</main>
        <Rodape lang="pt" />
        <Pilula lang="pt" />
      </body>
    </html>
  );
}
