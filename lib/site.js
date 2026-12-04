// Dados centrais do site. Edite aqui telefone, links e cases.
export const site = {
  nome: "Ascenda Web",
  url: "https://www.ascendaweb.com",
  whatsapp: "5585997712771",
  whatsappLabel: "(85) 99771-2771",
  email: "contato@ascendaweb.com",
  // versão em inglês
  whatsappEn: "353858541312",
  whatsappLabelEn: "+353 85 854 1312",
  emailEn: "hello@ascendaweb.com",
  instagram: "https://instagram.com/ascendaweb",
  // Rastreamento: cole os IDs do site antigo (ex.: "GTM-XXXXXXX", "G-XXXXXXXXXX", "1234567890")
  tracking: { gtmId: "GTM-MJ2Q365N", ga4Id: "", pixelId: "" },
  raiox: "https://raiox.ascendaweb.com/",
  cnpj: "68.580.726/0001-84",
  agenda: "Agenda aberta para dezembro",
};

export const wa = (texto, lang = "pt") =>
  `https://wa.me/${lang === "en" ? site.whatsappEn : site.whatsapp}?text=${encodeURIComponent(texto)}`;

// Telas que passam no fundo do hero (mesmos arquivos do site atual em /public/images)
export const telas = Array.from({ length: 16 }, (_, i) => `/images/pag${i + 1}.webp`);

// Cases da Home: só 3, com print + número
export const cases = [
  { img: "/images/pag5.webp", tipo: "Curso online · Advocacia", num: "60%", label: "taxa de conversão" },
  { img: "/images/pag14.webp", tipo: "Serviço · Dentista", num: "+190%", label: "aumento nos agendamentos" },
  { img: "/images/pag1.webp", tipo: "Curso online · Psicologia", num: "38%", label: "taxa de conversão" },
];

export const depoimentos = Array.from({ length: 6 }, (_, i) => `/images/proof${i + 1}.webp`);
