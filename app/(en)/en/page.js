import Link from "next/link";
import Telas from "@/components/Telas";
import { Seta, Whats } from "@/components/Icones";
import { wa, depoimentos } from "@/lib/site";

export const metadata = { alternates: { canonical: "/en", languages: { "pt-BR": "/", en: "/en", "x-default": "/" } } };

const msg = "Hi! I found Ascenda Web through your website.";

const services = [
  { t: "CRO audit", d: "We find out why traffic lands on your store and doesn't buy, then hand you a fix list ranked by impact.", items: ["Home, product, cart and checkout review", "Speed, tracking and heatmap analysis", "Prioritized action plan"], href: "/en/cro-audit", cta: "See packages" },
  { t: "Store and landing page improvements", d: "Shopify theme work, product pages and landing pages built to load fast and turn visits into sales.", items: ["Shopify, WordPress or custom", "Product page and checkout fixes", "Ready for paid traffic"], href: "/en/contact", cta: "Get a quote", destaque: true },
  { t: "Custom tools and automations", d: "Features and workflows built around how your business runs: less manual work, fewer errors, more time.", items: ["Custom Shopify features", "Automations and integrations (n8n)", "CRM, email and spreadsheets connected"], href: "/en/contact", cta: "Talk about your project" },
];

const results = [
  { img: "/images/pag5.webp", tipo: "Online course · Law", num: "60%", label: "conversion rate" },
  { img: "/images/pag14.webp", tipo: "Dental clinic", num: "+190%", label: "more bookings" },
  { img: "/images/pag1.webp", tipo: "Online course · Psychology", num: "38%", label: "conversion rate" },
];

const process = [
  { t: "Understand the business", d: "How you sell today, who buys and where the bottleneck is.", e: "Business map" },
  { t: "Map the numbers", d: "Where visitors come from, where they drop off and what each sale costs.", e: "Data-backed diagnosis" },
  { t: "Design the fix", d: "Store change, new feature or automation: only what solves the problem.", e: "Plan and quote" },
  { t: "Build", d: "Fast delivery, with tracking set up from day one.", e: "Live solution" },
  { t: "Measure and improve", d: "We follow the results and adjust based on what the data shows.", e: "Results report" },
];

const why = [
  { n: "01", t: "Business first, layout second", d: "Before suggesting anything, we learn how you sell and where you're losing money." },
  { n: "02", t: "One partner for store, tools and automation", d: "No need to juggle a designer, a developer and an analyst. The solution ships complete." },
  { n: "03", t: "You see what every change brought in", d: "Each delivery is tracked in GA4, so decisions come from numbers, not guesses." },
  { n: "04", t: "Built to grow with you", d: "We start at the right size and evolve the solution as the business scales." },
];

const stack = ["Shopify", "Liquid", "WordPress", "Next.js", "React", "n8n", "GA4", "Google Tag Manager", "Meta Ads", "Search Console", "Hotjar", "Clarity"];

export default function HomeEn() {
  return (
    <>
      <section className="hero">
        <Telas />
        <div className="hero-centro">
          <h1>Shopify stores and websites that turn visitors into customers.</h1>
          <p className="lead">Conversion audits, store improvements and custom tools for e-commerce brands. Every change is tracked, so you see exactly what it brought in.</p>
          <div className="acoes">
            <Link className="btn btn-verde btn-grande brilho" href="/en/cro-audit">Get a free audit <span className="ic"><Seta /></span></Link>
            <a className="btn btn-navy btn-grande" href={wa(msg, "en")} target="_blank" rel="noopener"><span className="ic"><Whats /></span>Message on WhatsApp</a>
          </div>
        </div>
      </section>

      <section className="bloco" id="servicos">
        <div className="container">
          <div className="cab"><h2>From first click to closed sale.</h2></div>
          <div className="grade g3">
            {services.map((s, idx) => (
              <Link key={s.t} href={s.href} className={`servico${s.destaque ? " escuro" : ""}`}>
                <span className="idx">0{idx + 1}</span>
                <h3>{s.t}</h3>
                <p>{s.d}</p>
                <ul>{s.items.map((i) => <li key={i}>{i}</li>)}</ul>
                <span className="ir">{s.cta} <span className="ic"><Seta /></span></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bloco" id="cases" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="cab"><h2>Client results.</h2></div>
          <div className="grade g3">
            {results.map((c) => (
              <article key={c.tipo} className="case">
                <img src={c.img} alt={`Project: ${c.tipo}`} loading="lazy" />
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
          <div className="cab"><h2>First we understand the problem. Then we build the fix.</h2></div>
          <ol className="fluxo">
            {process.map((m, i) => (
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
          <div className="cab"><h2>A technology partner, not a page factory.</h2></div>
          <div className="grade g4">
            {why.map((p) => <div key={p.n} className="card"><span className="num">{p.n}</span><h3>{p.t}</h3><p>{p.d}</p></div>)}
          </div>
        </div>
        <div className="esteira" aria-label="Tools we use">
          <div className="trilho">{[...stack, ...stack].map((s, i) => <span key={i}>{s}</span>)}</div>
        </div>
      </section>

      <section className="bloco" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="cab"><h2>Real messages from real clients.</h2></div>
          <div className="prints">
            {depoimentos.map((src, i) => <img key={src} src={src} alt={`Client message ${i + 1}`} loading="lazy" />)}
          </div>
        </div>
      </section>

      <section className="bloco faixa-escura tech final-tech">
        <div className="grid-bg" aria-hidden="true" />
        <div className="orbe o1" aria-hidden="true" /><div className="orbe o2" aria-hidden="true" />
        <div className="container final" style={{ position: "relative" }}>
          <h2>Tell us what you need.</h2>
          <p className="lead">We reply within 1 business day. No sales call required.</p>
          <div className="acoes">
            <a className="btn btn-verde btn-grande brilho" href={wa(msg, "en")} target="_blank" rel="noopener"><span className="ic"><Whats /></span>Message on WhatsApp</a>
            <Link className="btn btn-linha btn-grande" href="/en/cro-audit">Get a free audit</Link>
          </div>
        </div>
      </section>
    </>
  );
}
