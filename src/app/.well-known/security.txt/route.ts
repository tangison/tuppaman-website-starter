import { getCanonicalBaseUrl } from "@/lib/machineReadable";

export const dynamic = "force-static";

export function GET() {
  const baseUrl = getCanonicalBaseUrl(process.env.APP_URL);
  const body = [
    "Contact: mailto:contact@tpm.tangison.com",
    `Canonical: ${baseUrl}/.well-known/security.txt`,
    "Preferred-Languages: en",
    "Expires: 2027-12-31T23:59:59.000Z",
    `Policy: ${baseUrl}/privacy`,
    "",
  ].join("\n");

  return new Response(body, {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}
