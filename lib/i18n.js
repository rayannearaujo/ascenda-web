// Textos fixos do menu, rodapé e formulários, em PT e EN
export const rotas = {
  pt: { home: "/", audit: "/diagnostico", contact: "/contato" },
  en: { home: "/en", audit: "/en/cro-audit", contact: "/en/contact" },
};

export const t = {
  pt: {
    inicio: "Início", servicos: "Serviços", cases: "Resultados", metodo: "Método", contato: "Contato", cta: "Análise gratuita",
    trocar: "EN", trocarHref: "/en?lang=en", trocarLabel: "View in English",
    rodape1: "Sites, lojas, sistemas e automações, medidos desde o primeiro dia.",
    rodape2: "Fortaleza, CE · Atendimento no Brasil e no exterior",
    diag: "Diagnóstico de conversão", wa: "Olá! Vim pelo site da Ascenda.",
  },
  en: {
    inicio: "Home", servicos: "Services", cases: "Results", metodo: "Process", contato: "Contact", cta: "Free audit",
    trocar: "PT", trocarHref: "/?lang=pt", trocarLabel: "Ver em português",
    rodape1: "Conversion audits, Shopify stores and custom tools, tracked from day one.",
    rodape2: "Based in Brazil · Working with clients worldwide",
    diag: "CRO audit", wa: "Hi! I found Ascenda Web through your website.",
  },
};

// hreflang de cada par de páginas
export const idiomas = (pt, en) => ({ "pt-BR": pt, en, "x-default": pt });
