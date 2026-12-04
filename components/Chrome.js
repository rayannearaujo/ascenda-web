import Link from "next/link";
import { site, wa } from "@/lib/site";
import { t, rotas } from "@/lib/i18n";
import Logo from "@/components/Logo";

export function Topo({ lang = "pt" }) {
  const x = t[lang];
  return (
    <header className="topo">
      <div className="container">
        <Link href={rotas[lang].home} className="logo" aria-label="Ascenda Web"><Logo /></Link>
        <a className="idioma" href={x.trocarHref} hrefLang={lang === "pt" ? "en" : "pt-BR"} aria-label={x.trocarLabel}>{x.trocar}</a>
      </div>
    </header>
  );
}

export function Pilula({ lang = "pt" }) {
  const x = t[lang], r = rotas[lang];
  return (
    <nav className="pilula" aria-label="Menu">
      <Link href={r.home} className="inicio">{x.inicio}</Link>
      <Link className="opc" href={`${r.home === "/" ? "" : r.home}/#servicos`}>{x.servicos}</Link>
      <Link className="opc" href={`${r.home === "/" ? "" : r.home}/#cases`}>{x.cases}</Link>
      <Link className="opc" href={`${r.home === "/" ? "" : r.home}/#como-trabalhamos`}>{x.metodo}</Link>
      <Link className="opc" href={r.contact}>{x.contato}</Link>
      <Link className="cta" href={r.audit}>{x.cta}</Link>
    </nav>
  );
}

export function Rodape({ lang = "pt" }) {
  const x = t[lang], r = rotas[lang];
  return (
    <footer>
      <div className="container">
        <div>
          <div className="logo" style={{ marginBottom: 14 }}><Logo /></div>
          <p>{x.rodape1}</p>
          <p>{x.rodape2}{site.cnpj ? ` · CNPJ ${site.cnpj}` : ""}</p>
        </div>
        <nav aria-label="Footer">
          <Link href={r.audit}>{x.diag}</Link>
          {lang === "pt" && <a href={site.raiox} target="_blank" rel="noopener">Raio-X de Conversão (grátis)</a>}
          <Link href={r.contact}>{x.contato}</Link>
          <a href={site.instagram} target="_blank" rel="noopener">Instagram</a>
          <a href={wa(x.wa, lang)} target="_blank" rel="noopener">WhatsApp</a>
          <a href={x.trocarHref}>{x.trocarLabel}</a>
        </nav>
      </div>
      <div className="container" style={{ marginTop: 28 }}>© {new Date().getFullYear()} Ascenda Web</div>
    </footer>
  );
}
