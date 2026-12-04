"use client";
import { useState } from "react";
import { wa } from "@/lib/site";
import { registrarLead } from "@/components/Analytics";

const T = {
  pt: {
    raiox: { intro: "Olá! Quero a análise gratuita.", link: "Link da sua página ou loja", invest: "Quanto investe em anúncios por mês?", faixa: "Escolha uma faixa",
      faixas: ["Ainda não invisto", "Até R$ 1.000", "R$ 1.000 a R$ 5.000", "R$ 5.000 a R$ 20.000", "Mais de R$ 20.000"],
      nome: "Seu nome", contato: "WhatsApp", contatoType: "tel", contatoPh: "(00) 00000-0000", botao: "Quero minha análise gratuita", nota: "Você recebe a análise no WhatsApp em até 24 horas." },
    contato: { intro: "Olá! Vim pelo site da Ascenda.", nome: "Seu nome", precisa: "O que você precisa?", opcao: "Escolha uma opção",
      opcoes: ["Diagnóstico de conversão", "Site ou landing page", "Loja virtual", "Sistema ou app sob medida", "Automação", "Outro"],
      msg: "Conte em poucas linhas (opcional)", botao: "Enviar pelo WhatsApp", nota: "Respondemos em até 1 dia útil." },
    ok: "Pronto! Finalize o envio no WhatsApp que abriu.",
    rot: { nome: "Nome", link: "Página", invest: "Investimento em anúncios", contato: "Contato", servico: "Preciso de", msg: "Detalhes" },
  },
  en: {
    raiox: { intro: "Hi! I'd like the free audit.", link: "Your store or page URL", invest: "Monthly ad spend", faixa: "Choose a range",
      faixas: ["Not running ads yet", "Under $1,000", "$1,000 – $5,000", "$5,000 – $20,000", "Over $20,000"],
      nome: "Your name", contato: "Email", contatoType: "email", contatoPh: "you@company.com", botao: "Get my free audit", nota: "You'll get your audit within 24 hours." },
    contato: { intro: "Hi! I found Ascenda Web through your website.", nome: "Your name", precisa: "What do you need?", opcao: "Choose one",
      opcoes: ["CRO audit", "Shopify store improvements", "Landing page", "Custom tool or app", "Automation", "Something else"],
      msg: "A few lines about the project (optional)", botao: "Send via WhatsApp", nota: "We reply within 1 business day." },
    ok: "Done! Just hit send in the WhatsApp window that opened.",
    rot: { nome: "Name", link: "Store", invest: "Ad spend", contato: "Email", servico: "I need", msg: "Details" },
  },
};

export default function FormRaioX({ tipo = "raiox", lang = "pt" }) {
  const [enviado, setEnviado] = useState(false);
  const L = T[lang], x = L[tipo], r = L.rot;

  function enviar(e) {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(e.currentTarget));
    const linhas = tipo === "raiox"
      ? [`${r.nome}: ${d.nome}`, `${r.link}: ${d.link}`, `${r.invest}: ${d.invest}`, lang === "en" ? `${r.contato}: ${d.contato}` : ""]
      : [`${r.nome}: ${d.nome}`, `${r.servico}: ${d.servico}`, d.msg ? `${r.msg}: ${d.msg}` : ""];
    registrarLead({ form: tipo, lang, servico: d.servico || null, invest: d.invest || null });
    window.open(wa(`${x.intro}\n\n${linhas.filter(Boolean).join("\n")}`, lang), "_blank", "noopener");
    setEnviado(true);
  }

  const botao = <button className="btn btn-verde" type="submit" style={{ justifyContent: "center" }}>{x.botao}</button>;
  const nota = <p className="nota">{enviado ? L.ok : x.nota}</p>;

  if (tipo === "raiox") {
    return (
      <form className="form" onSubmit={enviar}>
        <label>{x.link}<input name="link" type="url" required placeholder="https://" /></label>
        <label>{x.invest}
          <select name="invest" required defaultValue="">
            <option value="" disabled>{x.faixa}</option>
            {x.faixas.map((f) => <option key={f}>{f}</option>)}
          </select>
        </label>
        <label>{x.nome}<input name="nome" required autoComplete="name" /></label>
        <label>{x.contato}<input name="contato" type={x.contatoType} required autoComplete={x.contatoType === "email" ? "email" : "tel"} placeholder={x.contatoPh} /></label>
        {botao}{nota}
      </form>
    );
  }
  return (
    <form className="form" onSubmit={enviar}>
      <label>{x.nome}<input name="nome" required autoComplete="name" /></label>
      <label>{x.precisa}
        <select name="servico" required defaultValue="">
          <option value="" disabled>{x.opcao}</option>
          {x.opcoes.map((o) => <option key={o}>{o}</option>)}
        </select>
      </label>
      <label>{x.msg}<textarea name="msg" rows={4} /></label>
      {botao}{nota}
    </form>
  );
}
