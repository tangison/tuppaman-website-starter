import test from "node:test";
import assert from "node:assert/strict";
import {
  buildAgentsManifest,
  buildAiPluginManifest,
  buildCapabilitiesPayload,
  buildJsonLdGraph,
  buildLlmsFullTxt,
  buildLlmsTxt,
  buildMcpManifest,
  buildOpenApiSpec,
  isKnownMarkdownRoute,
  normalizeMarkdownPath,
  parseAcceptsMarkdown,
  renderPageMarkdown,
} from "./machineReadable";

test("llms.txt and llms-full.txt use verified facts without em dashes", () => {
  const shortTxt = buildLlmsTxt("https://tuppaman.tangison.com");
  const fullTxt = buildLlmsFullTxt("https://tuppaman.tangison.com");

  assert.equal(shortTxt.includes("\u2014"), false);
  assert.equal(fullTxt.includes("\u2014"), false);
  assert.match(shortTxt, /contact@tpm\.tangison\.com/);
  assert.match(shortTxt, /CC\/2026\/10147/);
  assert.match(fullTxt, /From N\$5,000/);
  assert.match(fullTxt, /From N\$15,000/);
  assert.match(fullTxt, /From N\$12,500 \/ month/);
  assert.match(fullTxt, /Tangi Iigonda/);
});

test("markdown route normalization and negotiation detect .md and Accept header", () => {
  assert.equal(normalizeMarkdownPath("/services.md"), "/services");
  assert.equal(normalizeMarkdownPath("/about/"), "/about");
  assert.equal(isKnownMarkdownRoute("/services.md"), true);
  assert.equal(isKnownMarkdownRoute("/does-not-exist"), false);
  assert.equal(parseAcceptsMarkdown("text/markdown, text/html;q=0.9"), true);
  assert.equal(parseAcceptsMarkdown("text/html,application/xhtml+xml"), false);

  const md = renderPageMarkdown("/services.md");
  assert.ok(md && md.includes("# Services & Packages | Tuppaman"));
  assert.equal(renderPageMarkdown("/unknown-slug"), null);
});

test("manifests and JSON-LD schema graph contain connected @id entities", () => {
  const graph = buildJsonLdGraph();
  assert.equal(graph["@context"], "https://schema.org");
  assert.ok(Array.isArray(graph["@graph"]));
  const types = graph["@graph"].flatMap((node) =>
    Array.isArray(node["@type"]) ? node["@type"] : [node["@type"]]
  );
  assert.ok(types.includes("Organization"));
  assert.ok(types.includes("ProfessionalService"));
  assert.ok(types.includes("Person"));
  assert.ok(types.includes("WebSite"));
  assert.ok(types.includes("FAQPage"));

  const mcp = buildMcpManifest();
  assert.equal(mcp.contactEmail, "contact@tpm.tangison.com");
  assert.ok(mcp.tools.length >= 3);

  const agents = buildAgentsManifest();
  assert.equal(agents.provider.organization, "Tuppaman");
  assert.equal(agents.capabilities.markdownNegotiation, true);

  const plugin = buildAiPluginManifest();
  assert.equal(plugin.contact_email, "contact@tpm.tangison.com");

  const openapi = buildOpenApiSpec();
  assert.equal(openapi.openapi, "3.1.0");
  assert.ok(openapi.paths["/api/enquiry"]);

  const caps = buildCapabilitiesPayload();
  assert.equal(caps.services.length, 7);
  assert.equal(caps.sectors.length, 8);
});
