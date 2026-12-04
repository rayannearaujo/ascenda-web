import FormRaioX from "@/components/FormRaioX";
import { site } from "@/lib/site";

export const metadata = {
  title: "Diagnóstico de conversão para sites e lojas",
  description: "Descubra onde sua página ou loja perde vendas. Análise gratuita em 24h pelo WhatsApp e diagnóstico completo com plano de ação priorizado.",
  alternates: { canonical: "/diagnostico", languages: { "pt-BR": "/diagnostico", en: "/en/cro-audit", "x-default": "/diagnostico" } },
};

const sinais = [
  "Você investe em anúncios, o clique chega e a venda não vem.",
  "A página demora para abrir no celular.",
  "Você não sabe em que etapa as pessoas desistem.",
  "O GA4 ou o Pixel não mostram de onde vêm as vendas.",
  "Já mudou o layout e o resultado continuou igual.",
];

const escada = [
  { t: "Análise gratuita", p: "R$ 0", d: "3 pontos que mais travam sua conversão, enviados no WhatsApp em até 24h." },
  { t: "Diagnóstico de conversão", p: "a partir de R$ 690", d: "Análise completa da página ou loja com plano de ação em ordem de impacto.", destaque: true },
  { t: "Sprint de conversão", p: "a partir de R$ 2.500", d: "Implementamos as correções do diagnóstico e medimos o antes e depois." },
  { t: "Crescimento contínuo", p: "a partir de R$ 1.500/mês", d: "Testes, ajustes e relatórios todo mês, guiados por dados." },
];

const analise = [
  { t: "Velocidade", d: "Core Web Vitals, imagens, scripts e tempo de carregamento no celular." },
  { t: "Rastreamento", d: "GA4, GTM, Pixel e eventos de conversão funcionando de verdade." },
  { t: "Comportamento", d: "Mapa de calor e gravações: onde clicam, até onde rolam e onde saem." },
  { t: "Oferta e texto", d: "Clareza da promessa, prova social, objeções e chamadas para ação." },
  { t: "Checkout e formulários", d: "Atritos que fazem a pessoa desistir na última etapa." },
  { t: "Mobile", d: "Como a página se comporta no aparelho onde acontece a maior parte das visitas." },
];

const faq = [
  { q: "A análise é mesmo gratuita?", a: "Sim. Você manda o link e recebe os 3 pontos mais urgentes no WhatsApp. Sem compromisso." },
  { q: "Funciona para Shopify, WordPress e outras plataformas?", a: "Sim. Analisamos Shopify, WordPress, Nuvemshop, landing pages em construtores e sites feitos sob medida." },
  { q: "Vocês também fazem as correções?", a: "Sim. Depois do diagnóstico você pode implementar com seu time ou contratar o Sprint de conversão." },
  { q: "Quanto tempo leva o diagnóstico completo?", a: "Em média de 3 a 5 dias úteis, dependendo do tamanho da página ou loja." },
];

export default function Diagnostico() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org", "@type": "FAQPage",
        mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      }) }} />
      <section className="hero-interno">
        <div className="container duas">
          <div className="cab" style={{ marginBottom: 0 }}>
            <h1>Descubra onde sua página perde vendas. E corrija.</h1>
            <p className="lead">Mande o link. Em até 24 horas você recebe no WhatsApp os 3 pontos que mais travam a sua conversão.</p>
            <a className="raiox-link" href={site.raiox} target="_blank" rel="noopener">
              <strong>Quer um resultado agora?</strong> Faça o Raio-X de Conversão automático e veja a nota do seu site em segundos →
            </a>
          </div>
          <FormRaioX tipo="raiox" lang="pt" />
        </div>
      </section>

      <section className="bloco">
        <div className="container duas">
          <div className="cab">
            <h2>Você precisa de um diagnóstico se…</h2>
          </div>
          <ul className="lista">{sinais.map((s) => <li key={s}>{s}</li>)}</ul>
        </div>
      </section>

      <section className="bloco faixa-escura">
        <div className="container">
          <div className="cab">
            <h2>Seis frentes, um plano só.</h2>
          </div>
          <div className="grade g3">{analise.map((a) => <div key={a.t} className="card"><h3>{a.t}</h3><p>{a.d}</p></div>)}</div>
        </div>
      </section>

      <section className="bloco">
        <div className="container">
          <div className="cab">
            <h2>Comece grátis. Avance quando fizer sentido.</h2>
          </div>
          <div className="grade g4">
            {escada.map((e, i) => (
              <div key={e.t} className={`card${e.destaque ? " destaque-card" : ""}`}>
                <span className="num">Etapa {i + 1}</span>
                <h3>{e.t}</h3>
                <span className="preco">{e.p}</span>
                <p>{e.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bloco" style={{ paddingTop: 0 }}>
        <div className="container duas">
          <div>{faq.map((f) => <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>)}</div>
        </div>
      </section>
    </>
  );
}
