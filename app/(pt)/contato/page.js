import FormRaioX from "@/components/FormRaioX";
import { site, wa } from "@/lib/site";

export const metadata = {
  title: "Contato",
  description: "Fale com a Ascenda Web sobre seu site, loja, sistema ou app. Resposta em até 1 dia útil pelo WhatsApp.",
  alternates: { canonical: "/contato", languages: { "pt-BR": "/contato", en: "/en/contact", "x-default": "/contato" } },
};

export default function Contato() {
  return (
    <section className="hero-interno" style={{ paddingBottom: 110 }}>
      <div className="container duas">
        <div className="cab">
          <h1>Conte o que você precisa.</h1>
          <p className="lead">Sem ligação obrigatória. Responda em poucas linhas e a conversa continua no WhatsApp.</p>
          <ul className="lista" style={{ marginTop: 12 }}>
            <li><a href={wa("Olá! Vim pelo site da Ascenda.")} target="_blank" rel="noopener">WhatsApp {site.whatsappLabel}</a></li>
            <li><a href={`mailto:${site.email}`}>{site.email}</a></li>
            <li><a href={site.instagram} target="_blank" rel="noopener">Instagram @ascendaweb</a></li>
          </ul>
        </div>
        <FormRaioX tipo="contato" lang="pt" />
      </div>
    </section>
  );
}
