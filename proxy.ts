import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// El español se sirve desde la raíz sin cambiar la URL (/agendar), así no se
// pierde nada de lo que Google ya tiene indexado. Inglés y portugués van con
// prefijo (/en, /pt). Internamente todas las páginas viven en app/[lang].

const PREFIXED = ["en", "pt"];

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const first = pathname.split("/")[1];

  // /en/... y /pt/... se resuelven tal cual.
  if (PREFIXED.includes(first)) return;

  // /es/... redirige a la versión sin prefijo para no duplicar contenido.
  if (first === "es") {
    const url = request.nextUrl.clone();
    url.pathname = pathname.replace(/^\/es(?=\/|$)/, "") || "/";
    return NextResponse.redirect(url, 308);
  }

  // Todo lo demás es español: se reescribe internamente a /es/...
  const url = request.nextUrl.clone();
  url.pathname = `/es${pathname === "/" ? "" : pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  // Fuera: internos de Next, API y cualquier archivo con extensión
  // (imágenes, favicon, robots.txt, sitemap.xml, llms.txt).
  matcher: ["/((?!_next|api|.*\\..*).*)"],
};
