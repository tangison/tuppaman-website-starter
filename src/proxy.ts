import { NextRequest, NextResponse } from "next/server";
import {
  getCanonicalBaseUrl,
  isKnownMarkdownRoute,
  parseAcceptsMarkdown,
  renderPageMarkdown,
} from "@/lib/machineReadable";

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (
    pathname.startsWith("/api/") ||
    pathname.startsWith("/_next/") ||
    pathname.startsWith("/.well-known/") ||
    pathname.startsWith("/assets/") ||
    pathname.startsWith("/images/") ||
    pathname.startsWith("/videos/") ||
    pathname === "/llms.txt" ||
    pathname === "/llms-full.txt" ||
    pathname === "/openapi.json" ||
    pathname === "/robots.txt" ||
    pathname === "/sitemap.xml"
  ) {
    return NextResponse.next();
  }

  const wantsMdExtension = pathname.endsWith(".md") && pathname.length > 3;
  const wantsMdAccept = parseAcceptsMarkdown(request.headers.get("accept"));

  if ((wantsMdExtension || wantsMdAccept) && isKnownMarkdownRoute(pathname)) {
    const baseUrl = getCanonicalBaseUrl(process.env.APP_URL);
    const markdown = renderPageMarkdown(pathname, baseUrl);
    if (markdown) {
      return new NextResponse(markdown, {
        status: 200,
        headers: {
          "Content-Type": "text/markdown; charset=utf-8",
          Vary: "Accept",
          "Cache-Control": "public, max-age=1800, s-maxage=1800",
        },
      });
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
