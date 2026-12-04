import FormRaioX from "@/components/FormRaioX";

export const metadata = {
  title: "Shopify CRO audit",
  description: "Find where your Shopify store loses sales. Free quick audit in 24 hours, and full CRO audits from $150 with a prioritized action plan.",
  alternates: { canonical: "/en/cro-audit", languages: { "pt-BR": "/diagnostico", en: "/en/cro-audit", "x-default": "/diagnostico" } },
};

const signs = [
  "You pay for ads, the clicks arrive and the sales don't.",
  "Your store is slow on mobile.",
  "You don't know at which step people give up.",
  "GA4 or the Meta Pixel can't tell you where sales come from.",
  "You've redesigned before and the numbers stayed the same.",
];

const packages = [
  { t: "Free quick audit", p: "$0", d: "The 3 biggest conversion blockers on your store, sent within 24 hours." },
  { t: "Quick CRO Scan", p: "$150", d: "Home and one product page reviewed. 10 prioritized fixes in a PDF report. 3 days." },
  { t: "Full Store CRO Audit", p: "$300", d: "Home, product, cart and mobile checkout, plus a prioritized action plan. 5 days.", destaque: true },
  { t: "Audit + Data Deep Dive", p: "$500", d: "Full audit, GA4 and Clarity analysis, tracking check and a strategy call. 7 days." },
];

const checks = [
  { t: "Speed", d: "Core Web Vitals, images, apps and scripts slowing down mobile." },
  { t: "Tracking", d: "GA4, GTM, Meta Pixel and conversion events working properly." },
  { t: "Behavior", d: "Heatmaps and recordings: where people click, scroll and leave." },
  { t: "Offer and copy", d: "Clarity of the promise, social proof, objections and calls to action." },
  { t: "Cart and checkout", d: "Friction that makes people quit at the last step." },
  { t: "Mobile", d: "How the store works on the device where most visits happen." },
];

const faq = [
  { q: "Is the quick audit really free?", a: "Yes. Send your store URL and you'll get the 3 most urgent issues within 24 hours. No commitment." },
  { q: "Do you only work with Shopify?", a: "Shopify is our focus, but we also audit WordPress/WooCommerce stores and custom-built sites." },
  { q: "Can you implement the fixes?", a: "Yes. Implementing the top 3 fixes in your theme is a $200 add-on, and larger projects are quoted separately." },
  { q: "What do you need from me?", a: "Your store URL and collaborator access to Shopify. For the Deep Dive, read access to GA4 and Clarity." },
];

export default function CroAudit() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org", "@type": "FAQPage",
        mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      }) }} />
      <section className="hero-interno">
        <div className="container duas">
          <div className="cab" style={{ marginBottom: 0 }}>
            <h1>Find where your store loses sales. Then fix it.</h1>
            <p className="lead">Send your store URL. Within 24 hours you'll get the 3 issues hurting your conversion the most.</p>
          </div>
          <FormRaioX tipo="raiox" lang="en" />
        </div>
      </section>

      <section className="bloco">
        <div className="container duas">
          <div className="cab"><h2>You need an audit if…</h2></div>
          <ul className="lista">{signs.map((s) => <li key={s}>{s}</li>)}</ul>
        </div>
      </section>

      <section className="bloco faixa-escura tech">
        <div className="grid-bg" aria-hidden="true" />
        <div className="container" style={{ position: "relative" }}>
          <div className="cab"><h2>Six areas, one plan.</h2></div>
          <div className="grade g3">{checks.map((a) => <div key={a.t} className="card"><h3>{a.t}</h3><p>{a.d}</p></div>)}</div>
        </div>
      </section>

      <section className="bloco">
        <div className="container">
          <div className="cab"><h2>Start free. Go further when it makes sense.</h2></div>
          <div className="grade g4">
            {packages.map((e, i) => (
              <div key={e.t} className={`card${e.destaque ? " destaque-card" : ""}`}>
                <span className="num">{i === 0 ? "Free" : e.destaque ? "Most popular" : `Package ${i}`}</span>
                <h3>{e.t}</h3>
                <span className="preco">{e.p}</span>
                <p>{e.d}</p>
              </div>
            ))}
          </div>
          <p className="lead" style={{ marginTop: 24, fontSize: "1rem" }}>Add-on: we implement the top 3 fixes in your theme for $200.</p>
        </div>
      </section>

      <section className="bloco" style={{ paddingTop: 0 }}>
        <div className="container duas">
          <div className="cab"><h2>Before we start.</h2></div>
          <div>{faq.map((f) => <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>)}</div>
        </div>
      </section>
    </>
  );
}
