import {
  AI_DELIVERY_PILLARS,
  APPROACH_PRINCIPLES,
  BUSINESS_DIVISIONS,
  COMPANY_DIRECTION,
  COMPANY_IDENTITY,
  CONCEPT_PHASES,
  DELIVERY_SEQUENCE,
  ENTRY_PACKAGES,
  GOVERNANCE_PILLARS,
  INDEPENDENCE_COMMITMENTS,
  SECTORS,
  SERVICE_LINES,
  SITE_CONTACT,
  STRATEGIC_ALLIANCE_STATEMENT,
  STRATEGIC_PARTNERS,
} from "@/data/tuppaman";

export const PRIMARY_SITE_URL = "https://tuppaman.tangison.com";
export const SECONDARY_SITE_URL = "https://tpm.tangison.com";

export interface FaqEntry {
  question: string;
  answer: string;
}

export const TUPPAMAN_FAQS: FaqEntry[] = [
  {
    question: "What does Tuppaman do and who leads it?",
    answer:
      "Tuppaman is an AI-first independent project management and delivery firm led by Founder and CEO Tangi Iigonda across Namibia. Operating as a sister company of Tangison Technologies CC (Reg. CC/2026/10147) in Windhoek alongside delivery partner Mendozer Investments, Tuppaman represents investors, developers, businesses, and institutions from concept feasibility through operational handover.",
  },
  {
    question: "What do Tuppaman's starting packages cost?",
    answer:
      "Tuppaman offers three fixed-scope entry packages: Project Readiness Assessment starting from N$5,000 (5 to 7 days), Project Execution Plan starting from N$15,000 (2 to 3 weeks), and Independent Oversight starting from N$12,500 per month. Final fees are formally quoted around project complexity, duration, and travel prior to appointment.",
  },
  {
    question: "Does Tuppaman replace licensed engineers, architects, or quantity surveyors?",
    answer:
      "No. Tuppaman does not replace reserved statutory roles in engineering, architecture, quantity surveying, or licensed contracting. Instead, Tuppaman acts as the independent client representative coordinating tenders, consultants, contractors, budgets, schedules, and ICT readiness under transparent open-book governance.",
  },
  {
    question: "How does Tuppaman apply AI in physical project delivery?",
    answer:
      "Tuppaman pairs predictive critical-path schedule modeling, continuous tender and variation variance tracking, and automated weekly executive decision packs with disciplined on-site leadership across all eight core Namibian industries.",
  },
  {
    question: "How can clients or partners contact Tuppaman directly?",
    answer:
      "Reach Tuppaman directly at contact@tpm.tangison.com, call +264 83 676 4338 (083 676 4338), or submit a project readiness brief at https://tuppaman.tangison.com/contact. Active engagements receive weekly decision packs while the online Client Portal is being prepared.",
  },
];

export const LEGAL_DOC_SUMMARIES = {
  privacy: {
    title: "Privacy Notice",
    updated: "2027-01-15",
    summary:
      "How Tuppaman collects, protects, and processes enquiry contact details and project brief information in line with Namibian and international data protection principles.",
  },
  terms: {
    title: "Terms of Website Use & Scope Boundaries",
    updated: "2027-01-15",
    summary:
      "Website terms, indicative fee benchmark disclaimers, and clear separation between independent project management and reserved statutory professions.",
  },
  cookies: {
    title: "Cookie & Privacy Preference Notice",
    updated: "2027-01-15",
    summary:
      "Essential storage usage, zero pre-consent advertising trackers, and Global Privacy Control (Sec-GPC: 1) support.",
  },
  accessibility: {
    title: "Accessibility Statement",
    updated: "2027-01-15",
    summary:
      "Tuppaman's commitment to WCAG 2.2 AA accessibility, keyboard operability, reduced-motion support, and direct contact channels for accessible document requests.",
  },
} as const;

export function getCanonicalBaseUrl(envUrl?: string): string {
  const raw = (envUrl || PRIMARY_SITE_URL).trim().replace(/\/+$/, "");
  return raw || PRIMARY_SITE_URL;
}

export function buildLlmsTxt(baseUrl: string = PRIMARY_SITE_URL): string {
  const url = getCanonicalBaseUrl(baseUrl);
  return [
    "# Tuppaman",
    "",
    "> AI-first independent project management and delivery firm operating nationwide across Namibia. Led by Tangi Iigonda, operating as a sister company of Tangison Technologies CC (Reg. CC/2026/10147) in Windhoek alongside field partner Mendozer Investments.",
    "",
    "Tuppaman serves investors, developers, commercial operators, and institutions from concept feasibility and procurement through construction coordination, enterprise ICT integration, and operational handover.",
    "",
    "## Core Pages",
    `- [Home](${url}/): Value proposition, seven capabilities overview, eight sectors, and 7-stage delivery sequence`,
    `- [Services & Packages](${url}/services): Seven core project management capabilities and starting fee guides (From N$5,000 / N$15,000 / N$12,500 per month)`,
    `- [Industries & Delivery](${url}/project-management): Sector mandates across Agriculture, Manufacturing, ICT, Construction, Logistics, Energy, Tourism, and Enterprise Expansion`,
    `- [Company Profile & Capability Statement](${url}/about): Executive profile, corporate governance, four divisions, Tangison & Mendozer alliance, and printable/PDF capability statement`,
    `- [Client Portal](${url}/client-portal): Upcoming online visibility workspace for approved budgets, AI schedule alerts, and site logs`,
    `- [Contact & Readiness Assessment](${url}/contact): Project brief submission, readiness assessment router, and direct Namibia contact details`,
    `- [Email & Brand Kit](${url}/brand): Official communication tokens and specimens for contact@tpm.tangison.com`,
    "",
    "## Agent & Machine Discovery",
    `- [Full Text Digest (llms-full.txt)](${url}/llms-full.txt): Complete self-contained Markdown reference of all services, pricing guides, sectors, governance, and FAQs`,
    `- [Structured Capabilities JSON](${url}/api/capabilities): JSON catalog of services, packages, sectors, partners, and verified facts`,
    `- [OpenAPI 3.1 Specification](${url}/openapi.json): Schema for capabilities, email readiness status, and enquiry submission`,
    `- [MCP Manifest](${url}/.well-known/mcp.json): Read-only tool and resource discovery for Model Context Protocol clients`,
    `- [A2A Agent Card](${url}/.well-known/agents.json): Agent-to-agent organizational capability card`,
    `- [Markdown Mirrors](${url}/services.md): Append .md to any primary route or pass Accept: text/markdown`,
    "",
    "## Governance & Legal",
    `- [Privacy Notice](${url}/privacy): Client brief data handling and retention`,
    `- [Terms & Scope Boundaries](${url}/terms): Website terms and statutory separation commitments`,
    `- [Cookie & Preference Notice](${url}/cookies): Zero pre-consent tracking and Sec-GPC: 1 compliance`,
    `- [Accessibility Statement](${url}/accessibility): WCAG 2.2 AA conformance and alternative format contact`,
    `- [Security Disclosure](${url}/.well-known/security.txt): RFC 9116 vulnerability contact`,
    "",
    "## Direct Contact",
    `- Official Email: ${SITE_CONTACT.email}`,
    `- Telephone & WhatsApp: +264 83 676 4338 (${SITE_CONTACT.phoneDisplay})`,
    `- Capability Statement PDF: ${url}${COMPANY_IDENTITY.capabilityStatementPdf}`,
    "",
  ].join("\n");
}

export function buildLlmsFullTxt(baseUrl: string = PRIMARY_SITE_URL): string {
  const url = getCanonicalBaseUrl(baseUrl);
  const serviceLines = SERVICE_LINES.map(
    (s) =>
      `### ${s.step}. ${s.title}\n- Purpose: ${s.purpose}\n- Overview: ${s.description}\n- Includes: ${s.includes.join("; ")}\n- Outcome: ${s.outcome}`
  ).join("\n\n");

  const packageLines = ENTRY_PACKAGES.map(
    (p) =>
      `### ${p.name} (${p.feeGuide} | ${p.timeline})\n- Ideal for: ${p.idealFor}\n- Deliverables: ${p.deliverables.join("; ")}`
  ).join("\n\n");

  const sectorLines = SECTORS.map(
    (sec) =>
      `### ${sec.name} (${sec.tier})\n- What Tuppaman manages: ${sec.manage}\n- Key deliverable: ${sec.deliverable}\n- Statutory scope to confirm: ${sec.scopeToConfirm}`
  ).join("\n\n");

  const sequenceLines = DELIVERY_SEQUENCE.map(
    (st) => `- ${st.step} ${st.title}: ${st.description} (Client receives: ${st.clientReceives})`
  ).join("\n");

  const divisionLines = BUSINESS_DIVISIONS.map(
    (div) => `- ${div.code} ${div.name}: ${div.focus} [${div.functions.join("; ")}]`
  ).join("\n");

  const partnerLines = STRATEGIC_PARTNERS.map(
    (pt) => `- ${pt.name} (${pt.role}): ${pt.summary} Capabilities: ${pt.capabilities.join("; ")}. URL: ${pt.url}`
  ).join("\n");

  const faqLines = TUPPAMAN_FAQS.map((f) => `### ${f.question}\n${f.answer}`).join("\n\n");

  return [
    "# Tuppaman Full Context Digest",
    "",
    `Canonical URL: ${url}`,
    `Email Domain: ${SITE_CONTACT.emailDomain} (Official Inbox: ${SITE_CONTACT.email})`,
    `Phone / WhatsApp: ${SITE_CONTACT.phoneDisplay} (+264 83 676 4338)`,
    `Leadership: ${COMPANY_IDENTITY.ceo} (Founder & Chief Executive Officer)`,
    `Corporate Lineage: ${COMPANY_IDENTITY.sisterCompany} (${COMPANY_IDENTITY.parentReg}, ${COMPANY_IDENTITY.parentOffice})`,
    `Positioning: ${COMPANY_IDENTITY.positioning}`,
    `Promise: ${COMPANY_IDENTITY.promise}`,
    `Tagline: ${COMPANY_IDENTITY.tagline}`,
    "",
    "## Vision & Mission",
    `- Vision: ${COMPANY_DIRECTION.vision}`,
    `- Mission: ${COMPANY_DIRECTION.mission}`,
    `- AI Delivery Statement: ${COMPANY_IDENTITY.aiStatement}`,
    "",
    "## AI Delivery Pillars",
    ...AI_DELIVERY_PILLARS.map((p) => `- ${p.code} ${p.title}: ${p.detail}`),
    "",
    "## Seven Core Capabilities",
    serviceLines,
    "",
    "## Structured Starting Packages",
    packageLines,
    "",
    "## Eight Namibian Delivery Sectors",
    sectorLines,
    "",
    "## Seven-Stage Delivery Sequence",
    sequenceLines,
    "",
    "## Concept to Completion Phases",
    ...CONCEPT_PHASES.map((c) => `- ${c.step} ${c.title}`),
    "",
    "## Corporate Divisions",
    divisionLines,
    "",
    "## Strategic Alliance",
    STRATEGIC_ALLIANCE_STATEMENT,
    partnerLines,
    "",
    "## Independence & Governance Commitments",
    ...GOVERNANCE_PILLARS.map((g) => `- ${g.title}: ${g.detail}`),
    ...APPROACH_PRINCIPLES.map((a) => `- ${a.title}: ${a.description}`),
    ...INDEPENDENCE_COMMITMENTS.map((c) => `- ${c}`),
    "",
    "## Frequently Asked Questions",
    faqLines,
    "",
  ].join("\n");
}

const KNOWN_MARKDOWN_ROUTES = new Set([
  "/",
  "/services",
  "/project-management",
  "/about",
  "/client-portal",
  "/brand",
  "/contact",
  "/privacy",
  "/terms",
  "/cookies",
  "/accessibility",
]);

export function normalizeMarkdownPath(rawPath: string): string {
  let clean = (rawPath || "/").trim();
  clean = clean.split("?")[0].split("#")[0];
  if (clean.endsWith(".md") && clean.length > 3) {
    clean = clean.slice(0, -3);
  }
  if (!clean.startsWith("/")) {
    clean = `/${clean}`;
  }
  if (clean.length > 1 && clean.endsWith("/")) {
    clean = clean.slice(0, -1);
  }
  return clean || "/";
}

export function isKnownMarkdownRoute(path: string): boolean {
  return KNOWN_MARKDOWN_ROUTES.has(normalizeMarkdownPath(path));
}

export function parseAcceptsMarkdown(acceptHeader: string | null): boolean {
  if (!acceptHeader) return false;
  const lower = acceptHeader.toLowerCase();
  return (
    lower.includes("text/markdown") ||
    lower.includes("text/x-markdown") ||
    lower.includes("application/markdown")
  );
}

export function renderPageMarkdown(
  rawPath: string,
  baseUrl: string = PRIMARY_SITE_URL
): string | null {
  const path = normalizeMarkdownPath(rawPath);
  const url = getCanonicalBaseUrl(baseUrl);
  if (!KNOWN_MARKDOWN_ROUTES.has(path)) {
    return null;
  }

  switch (path) {
    case "/":
      return [
        "# Tuppaman: AI-First Independent Project Management & Delivery",
        "",
        `Source: ${url}/`,
        "",
        `${COMPANY_IDENTITY.sisterCompany} (${COMPANY_IDENTITY.parentReg})`,
        "",
        "From concept to completion. Managed with precision.",
        COMPANY_IDENTITY.aiStatement,
        "",
        "## Capabilities at a Glance",
        ...SERVICE_LINES.map((s) => `- **${s.step} ${s.title}**: ${s.purpose} (${s.outcome})`),
        "",
        "## Starting Packages",
        ...ENTRY_PACKAGES.map((p) => `- **${p.name}**: ${p.feeGuide} (${p.timeline})`),
        "",
        "## Eight Industries",
        ...SECTORS.map((sec) => `- **${sec.name}**: ${sec.manage}`),
        "",
        `Contact: ${SITE_CONTACT.email} | ${SITE_CONTACT.phoneDisplay}`,
        "",
      ].join("\n");

    case "/services":
      return [
        "# Services & Packages | Tuppaman",
        "",
        `Source: ${url}/services`,
        "",
        "One discipline. Seven capabilities. Concept to handover across Namibia.",
        "",
        "## Seven Core Capabilities",
        ...SERVICE_LINES.map(
          (s) =>
            `### ${s.step} ${s.title}\n${s.description}\n- Includes: ${s.includes.join(", ")}\n- Outcome: ${s.outcome}`
        ),
        "",
        "## Structured Starting Packages",
        ...ENTRY_PACKAGES.map(
          (p) =>
            `### ${p.name}: ${p.feeGuide} (${p.timeline})\nIdeal for: ${p.idealFor}\n- ${p.deliverables.join("\n- ")}`
        ),
        "",
        "## Frequently Asked Questions",
        ...TUPPAMAN_FAQS.map((f) => `### ${f.question}\n${f.answer}`),
        "",
      ].join("\n");

    case "/project-management":
      return [
        "# Industries & Delivery | Tuppaman",
        "",
        `Source: ${url}/project-management`,
        "",
        "AI-first project management across eight Namibian industries.",
        "",
        ...SECTORS.map(
          (sec) =>
            `## ${sec.name} (${sec.tier})\n- Scope managed: ${sec.manage}\n- Key deliverable: ${sec.deliverable}\n- Statutory alignment: ${sec.scopeToConfirm}`
        ),
        "",
        "## Delivery Sequence",
        ...DELIVERY_SEQUENCE.map((st) => `- ${st.step} ${st.title}: ${st.description}`),
        "",
      ].join("\n");

    case "/about":
      return [
        "# Company Profile & Capability Statement | Tuppaman",
        "",
        `Source: ${url}/about`,
        `PDF Download: ${url}${COMPANY_IDENTITY.capabilityStatementPdf}`,
        "",
        `- CEO: ${COMPANY_IDENTITY.ceo}`,
        `- Mandate: ${COMPANY_IDENTITY.positioning}`,
        `- Corporate Alliance: ${STRATEGIC_ALLIANCE_STATEMENT}`,
        "",
        "## Corporate Divisions",
        ...BUSINESS_DIVISIONS.map((d) => `- ${d.code} ${d.name}: ${d.focus}`),
        "",
        "## Independence Commitments",
        ...INDEPENDENCE_COMMITMENTS.map((c) => `- ${c}`),
        "",
      ].join("\n");

    case "/client-portal":
      return [
        "# Client Portal (Coming Soon) | Tuppaman",
        "",
        `Source: ${url}/client-portal`,
        "",
        "Online self-service AI project visibility for budgets, critical-path alerts, photographic logs, and approvals is opening soon.",
        `Active clients receive weekly executive decision packs via ${SITE_CONTACT.email}.`,
        "",
      ].join("\n");

    case "/brand":
      return [
        "# Email & Brand Kit (tpm.tangison.com) | Tuppaman",
        "",
        `Source: ${url}/brand`,
        "",
        "- Primary Canvas (Namib Bone): #F6F4EF",
        "- Secondary Surface (Limestone Linen): #ECEAE3",
        "- Primary Ink & Dark Ground (Namib Espresso): #140700",
        "- Primary Accent (Namib Red Sand): #9E3B24",
        "- Accent on Dark (Oxide Highlight): #D6765C",
        `- Verified Senders: contact@tpm.tangison.com, tangi@tpm.tangison.com -> routed via Cloudflare Email Routing & SPF/DKIM/DMARC.`,
        "",
      ].join("\n");

    case "/contact":
      return [
        "# Contact & Project Readiness Brief | Tuppaman",
        "",
        `Source: ${url}/contact`,
        "",
        `- Official Email: ${SITE_CONTACT.email}`,
        `- Phone & WhatsApp: ${SITE_CONTACT.phoneDisplay} (+264 83 676 4338)`,
        `- Operating Region: ${COMPANY_IDENTITY.market}`,
        `- API Endpoint: POST ${url}/api/enquiry (fields: mode, name, phone, email, projectType or assessment selectors, message)`,
        "",
      ].join("\n");

    case "/privacy":
      return `# ${LEGAL_DOC_SUMMARIES.privacy.title} | Tuppaman\n\nUpdated: ${LEGAL_DOC_SUMMARIES.privacy.updated}\n\n${LEGAL_DOC_SUMMARIES.privacy.summary}\nContact: ${SITE_CONTACT.email}\n`;
    case "/terms":
      return `# ${LEGAL_DOC_SUMMARIES.terms.title} | Tuppaman\n\nUpdated: ${LEGAL_DOC_SUMMARIES.terms.updated}\n\n${LEGAL_DOC_SUMMARIES.terms.summary}\nContact: ${SITE_CONTACT.email}\n`;
    case "/cookies":
      return `# ${LEGAL_DOC_SUMMARIES.cookies.title} | Tuppaman\n\nUpdated: ${LEGAL_DOC_SUMMARIES.cookies.updated}\n\n${LEGAL_DOC_SUMMARIES.cookies.summary}\nContact: ${SITE_CONTACT.email}\n`;
    case "/accessibility":
      return `# ${LEGAL_DOC_SUMMARIES.accessibility.title} | Tuppaman\n\nUpdated: ${LEGAL_DOC_SUMMARIES.accessibility.updated}\n\n${LEGAL_DOC_SUMMARIES.accessibility.summary}\nContact: ${SITE_CONTACT.email} | ${SITE_CONTACT.phoneDisplay}\n`;
    default:
      return null;
  }
}

export function buildCapabilitiesPayload(baseUrl: string = PRIMARY_SITE_URL) {
  const url = getCanonicalBaseUrl(baseUrl);
  return {
    name: COMPANY_IDENTITY.name,
    positioning: COMPANY_IDENTITY.positioning,
    tagline: COMPANY_IDENTITY.tagline,
    promise: COMPANY_IDENTITY.promise,
    leader: COMPANY_IDENTITY.ceo,
    sisterCompany: {
      name: COMPANY_IDENTITY.parentCompanyName,
      registration: COMPANY_IDENTITY.parentReg,
      office: COMPANY_IDENTITY.parentOffice,
      url: COMPANY_IDENTITY.parentUrl,
    },
    strategicPartners: STRATEGIC_PARTNERS,
    contact: {
      email: SITE_CONTACT.email,
      phone: "+264 83 676 4338",
      whatsapp: SITE_CONTACT.whatsappHref,
      region: COMPANY_IDENTITY.market,
    },
    packages: ENTRY_PACKAGES,
    services: SERVICE_LINES,
    sectors: SECTORS.map((s) => ({
      id: s.id,
      name: s.name,
      tier: s.tier,
      manage: s.manage,
      deliverable: s.deliverable,
      scopeToConfirm: s.scopeToConfirm,
      url: `${url}/project-management#${s.id}`,
    })),
    deliverySequence: DELIVERY_SEQUENCE,
    governanceCommitments: INDEPENDENCE_COMMITMENTS,
    capabilityStatementPdf: `${url}${COMPANY_IDENTITY.capabilityStatementPdf}`,
    llmsTxt: `${url}/llms.txt`,
  };
}

export function buildMcpManifest(baseUrl: string = PRIMARY_SITE_URL) {
  const url = getCanonicalBaseUrl(baseUrl);
  return {
    schemaVersion: "2025-03-26",
    name: "tuppaman-public-discovery",
    description:
      "Read-only project management capability index, pricing packages, and brief intake interface for Tuppaman in Namibia.",
    homepage: url,
    contactEmail: SITE_CONTACT.email,
    resources: [
      {
        uri: `${url}/llms.txt`,
        name: "Tuppaman AI Site Map",
        mimeType: "text/markdown",
      },
      {
        uri: `${url}/llms-full.txt`,
        name: "Tuppaman Complete Context Digest",
        mimeType: "text/markdown",
      },
      {
        uri: `${url}/api/capabilities`,
        name: "Structured Capabilities & Packages JSON",
        mimeType: "application/json",
      },
      {
        uri: `${url}/openapi.json`,
        name: "OpenAPI 3.1 Specification",
        mimeType: "application/json",
      },
    ],
    tools: [
      {
        name: "get_capabilities",
        description: "Retrieve Tuppaman's seven capabilities, starting N$ package guides, eight Namibian industries, and alliance credentials.",
        method: "GET",
        endpoint: `${url}/api/capabilities`,
      },
      {
        name: "get_markdown_page",
        description: "Retrieve a clean Markdown digest for /, /services, /project-management, /about, /client-portal, /brand, or /contact.",
        method: "GET",
        endpoint: `${url}/api/markdown?path=/services`,
      },
      {
        name: "submit_project_brief",
        description: "Submit a quick project brief or readiness assessment to contact@tpm.tangison.com.",
        method: "POST",
        endpoint: `${url}/api/enquiry`,
      },
    ],
  };
}

export function buildAgentsManifest(baseUrl: string = PRIMARY_SITE_URL) {
  const url = getCanonicalBaseUrl(baseUrl);
  return {
    name: "Tuppaman Project Delivery",
    description:
      "AI-first independent project management and client-side representation across Namibia. Sister company of Tangison Technologies CC (CC/2026/10147).",
    url,
    version: "1.0.0",
    provider: {
      organization: "Tuppaman",
      sisterOrganization: "Tangison Technologies CC (CC/2026/10147)",
      partnerOrganization: "Mendozer Investments",
      url,
      contactEmail: SITE_CONTACT.email,
    },
    documentationUrl: `${url}/llms-full.txt`,
    openapiUrl: `${url}/openapi.json`,
    mcpManifestUrl: `${url}/.well-known/mcp.json`,
    capabilities: {
      streaming: false,
      pushNotifications: false,
      markdownNegotiation: true,
    },
    skills: [
      {
        id: "read-capabilities",
        name: "Read Capabilities & Fee Benchmarks",
        description: "Inspect Tuppaman's seven lifecycle project management capabilities and fixed-scope entry packages.",
        endpoint: `${url}/api/capabilities`,
      },
      {
        id: "submit-enquiry",
        name: "Submit Project Brief",
        description: "Submit a structured client project brief or readiness assessment.",
        endpoint: `${url}/api/enquiry`,
      },
    ],
  };
}

export function buildAiPluginManifest(baseUrl: string = PRIMARY_SITE_URL) {
  const url = getCanonicalBaseUrl(baseUrl);
  return {
    schema_version: "v1",
    name_for_human: "Tuppaman",
    name_for_model: "tuppaman_project_management",
    description_for_human:
      "AI-first independent Namibian project management, readiness packages, and brief intake.",
    description_for_model:
      "Inspect Tuppaman's seven project management capabilities, eight Namibian industry verticals, starting package fee guides (From N$5,000, From N$15,000, From N$12,500/month), Tangison Technologies CC sister-company governance, or submit a project enquiry.",
    auth: { type: "none" },
    api: {
      type: "openapi",
      url: `${url}/openapi.json`,
      is_user_authenticated: false,
    },
    logo_url: `${url}/assets/aistudio/wolf_icon_d027f6e4.png`,
    contact_email: SITE_CONTACT.email,
    legal_info_url: `${url}/terms`,
  };
}

export function buildOpenApiSpec(baseUrl: string = PRIMARY_SITE_URL) {
  const url = getCanonicalBaseUrl(baseUrl);
  return {
    openapi: "3.1.0",
    info: {
      title: "Tuppaman Public Discovery & Brief Intake API",
      version: "1.0.0",
      description:
        "Machine-readable service catalog, health status, Markdown mirror endpoint, and verified project brief intake for Tuppaman.",
      contact: {
        name: "Tuppaman Desk",
        email: SITE_CONTACT.email,
        url,
      },
    },
    servers: [
      { url, description: "Primary production host" },
      { url: SECONDARY_SITE_URL, description: "TPM alias host" },
    ],
    paths: {
      "/api/health": {
        get: {
          operationId: "getHealth",
          summary: "Public readiness check for uptime monitors",
          responses: {
            "200": { description: "Service operational" },
          },
        },
      },
      "/api/capabilities": {
        get: {
          operationId: "getCapabilities",
          summary: "Get Tuppaman capabilities, N$ fee benchmarks, sectors, and corporate partners",
          responses: {
            "200": { description: "Structured JSON capability catalog" },
          },
        },
      },
      "/api/markdown": {
        get: {
          operationId: "getPageMarkdown",
          summary: "Render a clean Markdown representation of any public Tuppaman page",
          parameters: [
            {
              name: "path",
              in: "query",
              required: true,
              schema: { type: "string", example: "/services" },
            },
          ],
          responses: {
            "200": { description: "text/markdown digest" },
            "404": { description: "Route not found" },
          },
        },
      },
      "/api/enquiry": {
        post: {
          operationId: "submitEnquiry",
          summary: "Dispatch a project brief or readiness assessment to contact@tpm.tangison.com",
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  required: ["name", "phone"],
                  properties: {
                    mode: { type: "string", enum: ["quick", "assessment"] },
                    name: { type: "string", minLength: 2, maxLength: 100 },
                    phone: { type: "string", minLength: 6, maxLength: 40 },
                    email: { type: "string", format: "email" },
                    projectType: { type: "string" },
                    objective: { type: "string" },
                    region: { type: "string" },
                    investment: { type: "string" },
                    message: { type: "string", maxLength: 2000 },
                  },
                },
              },
            },
          },
          responses: {
            "200": { description: "Brief accepted and queued for email dispatch" },
            "400": { description: "Validation failed" },
            "429": { description: "Rate limit exceeded; Retry-After returned" },
          },
        },
      },
    },
  };
}

export function buildJsonLdGraph(baseUrl: string = PRIMARY_SITE_URL) {
  const url = getCanonicalBaseUrl(baseUrl);
  const orgId = `${url}/#organization`;
  const websiteId = `${url}/#website`;
  const ceoId = `${url}/#tangi-iigonda`;
  const tangisonId = "https://tangison.com/#organization";
  const mendozerId = "https://mendozer.com/#organization";

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Organization", "ProfessionalService"],
        "@id": orgId,
        name: COMPANY_IDENTITY.name,
        alternateName: ["Tuppaman Project Management", "TPM Namibia"],
        url,
        sameAs: [SECONDARY_SITE_URL, COMPANY_IDENTITY.parentUrl],
        logo: `${url}/assets/aistudio/wolf_icon_d027f6e4.png`,
        image: `${url}/images/hero-poster.jpg`,
        description:
          "AI-first independent project management and delivery firm across Namibia, representing investors, businesses, and institutions from feasibility to operational handover.",
        slogan: COMPANY_IDENTITY.tagline,
        email: SITE_CONTACT.email,
        telephone: "+264836764338",
        areaServed: {
          "@type": "Country",
          name: "Namibia",
        },
        address: {
          "@type": "PostalAddress",
          addressLocality: "Windhoek",
          addressRegion: "Khomas",
          addressCountry: "NA",
        },
        founder: { "@id": ceoId },
        parentOrganization: { "@id": tangisonId },
        knowsAbout: [
          "Project Management",
          "AI-Assisted Programme Forecasting",
          "Construction Governance",
          "Agribusiness & Cold-Chain Infrastructure",
          "Enterprise ICT Rollouts",
          "Industrial & Logistics Facilities",
          "Project Recovery",
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Tuppaman Starting Packages",
          itemListElement: ENTRY_PACKAGES.map((pkg, index) => ({
            "@type": "Offer",
            position: index + 1,
            name: pkg.name,
            description: `${pkg.idealFor}. Deliverables: ${pkg.deliverables.join(", ")}.`,
            priceCurrency: "NAD",
            priceSpecification: {
              "@type": "UnitPriceSpecification",
              priceCurrency: "NAD",
              price: pkg.id === "readiness" ? "5000" : pkg.id === "execution-plan" ? "15000" : "12500",
              unitText: pkg.timeline,
            },
            offeredBy: { "@id": orgId },
          })),
        },
      },
      {
        "@type": "Person",
        "@id": ceoId,
        name: COMPANY_IDENTITY.ceo,
        jobTitle: "Founder & Chief Executive Officer",
        worksFor: { "@id": orgId },
      },
      {
        "@type": "Organization",
        "@id": tangisonId,
        name: COMPANY_IDENTITY.parentCompanyName,
        identifier: COMPANY_IDENTITY.parentReg,
        url: COMPANY_IDENTITY.parentUrl,
      },
      {
        "@type": "Organization",
        "@id": mendozerId,
        name: "Mendozer Investments",
        url: "https://mendozer.com",
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        url,
        name: "Tuppaman",
        publisher: { "@id": orgId },
        inLanguage: "en-NA",
      },
      {
        "@type": "FAQPage",
        "@id": `${url}/#faq`,
        mainEntity: TUPPAMAN_FAQS.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
      },
    ],
  };
}
