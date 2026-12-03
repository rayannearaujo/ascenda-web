import { NextResponse } from "next/server";

// Pares de páginas PT -> EN
const PT_PARA_EN = { "/": "/en", "/diagnostico": "/en/cro-audit", "/contato": "/en/contact" };
const UM_ANO = 60 * 60 * 24 * 365;

export function proxy(request) {
  const url = request.nextUrl;
  const escolha = url.searchParams.get("lang");

  // 1) Botão PT/EN: salva a escolha e limpa o endereço
  if (escolha === "pt" || escolha === "en") {
    url.searchParams.delete("lang");
    const res = NextResponse.redirect(url);
    res.cookies.set("lang", escolha, { maxAge: UM_ANO, path: "/" });
    return res;
  }

  // 2) Só redireciona páginas em português, e só quando faz sentido
  const destino = PT_PARA_EN[url.pathname];
  if (!destino) return NextResponse.next();

  const cookie = request.cookies.get("lang")?.value;
  if (cookie === "pt") return NextResponse.next();

  // idioma principal do navegador (robôs como o Google não mandam esse cabeçalho, então não são redirecionados)
  const principal = (request.headers.get("accept-language") || "").split(",")[0].trim().toLowerCase();
  if (cookie === "en" || principal.startsWith("en")) {
    return NextResponse.redirect(new URL(destino, request.url));
  }
  return NextResponse.next();
}

export const config = { matcher: ["/", "/diagnostico", "/contato"] };
