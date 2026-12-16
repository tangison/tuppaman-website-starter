import { buildJsonLdGraph, getCanonicalBaseUrl } from "@/lib/machineReadable";

export function JsonLdGraph() {
  const baseUrl = getCanonicalBaseUrl(process.env.APP_URL);
  const graph = buildJsonLdGraph(baseUrl);

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }}
    />
  );
}
