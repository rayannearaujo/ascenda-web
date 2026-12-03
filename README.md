# Ascenda Web — site em Next.js

Páginas: `/` (Home), `/diagnostico`, `/contato`. Tudo gerado como HTML estático (bom para Google e IAs), com título e descrição por página, `sitemap.xml`, `robots.txt` e dados estruturados.

## Antes de subir
1. Copie a pasta `public/images` do projeto atual (Vite) para `public/images` deste projeto. Os nomes já batem: `pag1.webp` … `pag16.webp` (telas do hero e cases) e `proof1.webp` … `proof6.webp` (depoimentos).
2. Troque `public/logo.svg` pelo arquivo da sua logomarca (o atual é só o nome escrito) e copie o `favicon.svg`.
3. Confira em `lib/site.js`: e-mail, texto da agenda ("Agenda aberta para dezembro") e quais imagens/números aparecem nos 3 cases.

## Rodar localmente
npm install
npm run dev

## Publicar na Vercel (mesmo projeto de hoje)
Suba estes arquivos no repositório do site (pode ser numa branch nova), e a Vercel detecta Next.js sozinha. Se ela continuar como "Vite", em Settings → Build & Deployment mude o Framework Preset para Next.js.
