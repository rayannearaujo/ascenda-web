import { site } from "@/lib/site";

const pares = [["/", "/en"], ["/diagnostico", "/en/cro-audit"], ["/contato", "/en/contact"]];

export default function sitemap() {
  return pares.flatMap(([pt, en]) => {
    const languages = { "pt-BR": site.url + pt, en: site.url + en };
    return [
      { url: site.url + pt, lastModified: new Date(), priority: pt === "/" ? 1 : 0.8, alternates: { languages } },
      { url: site.url + en, lastModified: new Date(), priority: 0.8, alternates: { languages } },
    ];
  });
}
