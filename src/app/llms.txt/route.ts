import { buildLlmsTxt, getCanonicalBaseUrl } from "@/lib/machineReadable";

export const dynamic = "force-static";

export function GET() {
  const baseUrl = getCanonicalBaseUrl(process.env.APP_URL);
  return new Response(buildLlmsTxt(baseUrl), {
    status: 200,
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}
