import FormRaioX from "@/components/FormRaioX";
import { site, wa } from "@/lib/site";

export const metadata = {
  title: "Contact",
  description: "Talk to Ascenda Web about your Shopify store, landing page, custom tool or automation. We reply within 1 business day.",
  alternates: { canonical: "/en/contact", languages: { "pt-BR": "/contato", en: "/en/contact", "x-default": "/contato" } },
};

export default function Contact() {
  return (
    <section className="hero-interno" style={{ paddingBottom: 110 }}>
      <div className="container duas">
        <div className="cab">
          <h1>Tell us what you need.</h1>
          <p className="lead">No sales call required. A few lines are enough, and we take it from there.</p>
          <ul className="lista" style={{ marginTop: 12 }}>
            <li><a href={wa("Hi! I found Ascenda Web through your website.", "en")} target="_blank" rel="noopener">WhatsApp {site.whatsappLabelEn}</a></li>
            <li><a href={`mailto:${site.emailEn}`}>{site.emailEn}</a></li>
            <li><a href={site.instagram} target="_blank" rel="noopener">Instagram @ascendaweb</a></li>
          </ul>
        </div>
        <FormRaioX tipo="contato" lang="en" />
      </div>
    </section>
  );
}
