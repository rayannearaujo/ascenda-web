import Link from "next/link";
import Telas from "@/components/Telas";
import { Seta, Whats } from "@/components/Icones";
import { wa, cases, depoimentos } from "@/lib/site";

const I = { seta: <Seta />, whats: <Whats /> };

const servicos = [
  { t: "Diagnóstico de conversão", d: "Descobrimos por que o tráfego chega e não vira venda, e entregamos o plano de correção em ordem de impacto.", itens: ["Análise de página, loja e funil", "Velocidade, rastreamento e mapa de calor", "Plano de ação priorizado"], href: "/diagnostico", cta: "Ver como funciona" },
  { t: "Sites, landing pages e lojas", d: "Sites institucionais, páginas de venda e lojas virtuais feitos para aparecer no Google e transformar visita em contato.", itens: ["Shopify, WordPress ou sob medida", "SEO e Google desde o início", "Pronto para anúncios"], href: "/contato", cta: "Pedir orçamento", destaque: true },
  { t: "Sistemas, apps e automações", d: "Ferramentas sob medida para o processo do seu negócio: menos trabalho manual, menos erro, mais tempo.", itens: ["Painéis e áreas de cliente", "Automações e integrações (n8n)", "CRM, WhatsApp e planilhas conectados"], href: "/contato", cta: "Conversar sobre o projeto" },
];

const metodo = [
  { t: "Entender o negócio", d: "Como você vende hoje, quem é o cliente e onde está o gargalo.", e: "Mapa do negócio" },
  { t: "Mapear os números", d: "De onde vêm os contatos, onde eles desistem e quanto custa cada venda.", e: "Diagnóstico com dados" },
  { t: "Desenhar a solução", d: "Site, sistema, automação ou ajuste: só o que resolve o problema.", e: "Plano e orçamento" },
  { t: "Construir", d: "Entregas rápidas, com rastreamento configurado desde o primeiro dia.", e: "Solução no ar" },
  { t: "Medir e melhorar", d: "Acompanhamos o resultado e ajustamos com base no que os números mostram.", e: "Relatório de resultado" },
];

const porque = [
  { n: "01", t: "Começamos pelo negócio, não pelo layout", d: "Antes de propor qualquer coisa, entendemos como você vende e onde está perdendo dinheiro." },
  { n: "02", t: "Um parceiro só para site, sistema e automação", d: "Você não precisa juntar designer, programador e gestor de tráfego. A solução sai inteira." },
  { n: "03", t: "Você sabe o que cada real trouxe", d: "Cada entrega já sai medindo contatos e vendas, para decidir com número e não com achismo." },
  { n: "04", t: "Tecnologia que acompanha o crescimento", d: "Começamos do tamanho certo e evoluímos a solução conforme o negócio cresce." },
];

const stack = ["Shopify", "WordPress", "Next.js", "React", "n8n", "GA4", "Google Tag Manager", "Meta Ads", "Search Console", "Hotjar", "Clarity", "WhatsApp API"];

export const metadata = { alternates: { canonical: "/", languages: { "pt-BR": "/", en: "/en", "x-default": "/" } } };

export default function Home() {
  return (
    <>
      <section className="hero">
        <Telas />
        <div className="hero-centro">
          <h1>Sites, lojas e sistemas que trazem clientes para o seu negócio.</h1>
          <p className="lead">Criação de sites, lojas virtuais, sistemas sob medida e automações. E mostramos, com números, quantos contatos e vendas cada um trouxe.</p>
          <div className="acoes">
            <Link className="btn btn-verde btn-grande brilho" href="/diagnostico">Quero uma análise gratuita <span className="ic">{I.seta}</span></Link>
            <a className="btn btn-navy btn-grande" href={wa("Olá! Vim pelo site da Ascenda.")} target="_blank" rel="noopener"><span className="ic">{I.whats}</span>Falar no WhatsApp</a>
          </div>
        </div>
      </section>

      <section className="bloco" id="servicos">
        <div className="container">
          <div className="cab">
            <h2>Do primeiro clique à venda fechada.</h2>
          </div>
          <div className="grade g3">
            {servicos.map((s, idx) => (
              <Link key={s.t} href={s.href} className={`servico${s.destaque ? " escuro" : ""}`}>
                                <span className="idx">0{idx + 1}</span>
                <h3>{s.t}</h3>
                <p>{s.d}</p>
                <ul>{s.itens.map((i) => <li key={i}>{i}</li>)}</ul>
                <span className="ir">{s.cta} <span className="ic">{I.seta}</span></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bloco" id="cases" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="cab">
            <h2>Resultados de clientes.</h2>
          </div>
          <div className="grade g3">
            {cases.map((c) => (
              <article key={c.tipo} className="case">
                <img src={c.img} alt={`Projeto ${c.tipo}`} loading="lazy" />
                <div className="sobre">
                  <span className="tipo">{c.tipo}</span>
                  <span className="n">{c.num}</span>
                  <span className="lbl">{c.label}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bloco faixa-escura tech" id="como-trabalhamos">
        <div className="grid-bg" aria-hidden="true" />
        <div className="orbe o1" aria-hidden="true" /><div className="orbe o2" aria-hidden="true" />
        <div className="container" style={{ position: "relative" }}>
          <div className="cab">
            <h2>Primeiro entendemos o problema. Depois construímos a solução.</h2>
          </div>
          <ol className="fluxo">
            {metodo.map((m, i) => (
              <li key={m.t}>
                <span className="no">{String(i + 1).padStart(2, "0")}</span>
                <h3>{m.t}</h3>
                <p>{m.d}</p>
                <span className="entrega">{m.e}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bloco">
        <div className="container">
          <div className="cab">
            <h2>Um parceiro de tecnologia, não uma fábrica de páginas.</h2>
          </div>
          <div className="grade g4">
            {porque.map((p) => (
              <div key={p.n} className="card"><span className="num">{p.n}</span><h3>{p.t}</h3><p>{p.d}</p></div>
            ))}
          </div>
        </div>
        <div className="esteira" aria-label="Tecnologias que usamos">
          <div className="trilho">{[...stack, ...stack].map((s, i) => <span key={i}>{s}</span>)}</div>
        </div>
      </section>

      <section className="bloco" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="cab">
            <h2>Prints reais de clientes reais.</h2>
          </div>
          <div className="prints">
            {depoimentos.map((src, i) => <img key={src} src={src} alt={`Depoimento de cliente ${i + 1}`} loading="lazy" />)}
          </div>
        </div>
      </section>

      <section className="bloco faixa-escura tech final-tech">
        <div className="grid-bg" aria-hidden="true" />
        <div className="orbe o1" aria-hidden="true" /><div className="orbe o2" aria-hidden="true" />
        <div className="container final" style={{ position: "relative" }}>
          <h2>Conte o que você precisa.</h2>
          <p className="lead">Respondemos em até 1 dia útil, sem ligação obrigatória.</p>
          <div className="acoes">
            <a className="btn btn-verde btn-grande brilho" href={wa("Olá! Vim pelo site da Ascenda.")} target="_blank" rel="noopener"><span className="ic">{I.whats}</span>Falar no WhatsApp</a>
            <Link className="btn btn-linha btn-grande" href="/diagnostico">Quero uma análise gratuita</Link>
          </div>
        </div>
      </section>
    </>
  );
}
