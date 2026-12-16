import { getCanonicalBaseUrl, renderPageMarkdown } from "@/lib/machineReadable";

export function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const rawPath = searchParams.get("path") || "/";
  const baseUrl = getCanonicalBaseUrl(process.env.APP_URL);
  const markdown = renderPageMarkdown(rawPath, baseUrl);

  if (!markdown) {
    return new Response("# 404 Not Found\n\nNo Markdown mirror exists for this route.\n", {
      status: 404,
      headers: {
        "Content-Type": "text/markdown; charset=utf-8",
      },
    });
  }

  return new Response(markdown, {
    status: 200,
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      Vary: "Accept",
      "Cache-Control": "public, max-age=1800, s-maxage=1800",
    },
  });
}
