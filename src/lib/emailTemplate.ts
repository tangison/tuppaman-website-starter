import type { ValidatedEnquiry } from "@/lib/enquiryValidation";

export const EMAIL_BRAND_TOKENS = {
  bg: "#f6f4ef",
  surface: "#eceae3",
  card: "#fefdfb",
  ink: "#140700",
  inkMuted: "#524e4b",
  accent: "#c8102e",
  accentOnDark: "#f24848",
  onDark: "#f6f4ef",
  onDarkMuted: "#c2beb6",
  border: "#e0ddd4",
  senderAddress: "contact@tpm.tangison.com",
  senderDomain: "tpm.tangison.com",
  webPrimary: "https://tuppaman.tangison.com",
  webAlt: "https://tpm.tangison.com",
  phoneDisplay: "083 676 4338",
} as const;

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function renderRows(rows: Array<{ label: string; value: string }>): string {
  return rows
    .filter((r) => r.value.trim().length > 0)
    .map(
      (r) => `
        <tr>
          <td style="padding:12px 0;border-bottom:1px solid ${EMAIL_BRAND_TOKENS.border};width:38%;font-size:13px;font-weight:600;color:${EMAIL_BRAND_TOKENS.inkMuted};vertical-align:top;">
            ${escapeHtml(r.label)}
          </td>
          <td style="padding:12px 0;border-bottom:1px solid ${EMAIL_BRAND_TOKENS.border};font-size:14px;color:${EMAIL_BRAND_TOKENS.ink};font-weight:500;vertical-align:top;">
            ${escapeHtml(r.value)}
          </td>
        </tr>`
    )
    .join("");
}

function wrapBrandedShell(
  kicker: string,
  headline: string,
  bodyInnerHtml: string,
  baseUrl: string
): string {
  const safeBase = baseUrl.replace(/\/+$/, "");
  const emblemUrl = `${safeBase}/assets/aistudio/wolf_icon_d027f6e4.png`;

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(headline)}</title>
</head>
<body style="margin:0;padding:0;background-color:${EMAIL_BRAND_TOKENS.bg};color:${EMAIL_BRAND_TOKENS.ink};font-family:'Manrope','Plus Jakarta Sans',-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif;-webkit-font-smoothing:antialiased;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:${EMAIL_BRAND_TOKENS.bg};padding:28px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="width:100%;max-width:600px;background-color:${EMAIL_BRAND_TOKENS.card};border:1px solid ${EMAIL_BRAND_TOKENS.border};border-radius:16px;overflow:hidden;">
          <tr>
            <td style="background-color:${EMAIL_BRAND_TOKENS.ink};padding:28px 32px;border-bottom:3px solid ${EMAIL_BRAND_TOKENS.accent};">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  <td style="vertical-align:middle;">
                    <span style="display:inline-block;font-size:12px;font-weight:700;letter-spacing:0.12em;text-transform:uppercase;color:${EMAIL_BRAND_TOKENS.accentOnDark};margin-bottom:6px;">
                      TUPPAMAN · ${escapeHtml(EMAIL_BRAND_TOKENS.senderDomain.toUpperCase())}
                    </span>
                    <div style="font-size:24px;line-height:1.15;font-weight:700;color:${EMAIL_BRAND_TOKENS.onDark};letter-spacing:-0.02em;">
                      ${escapeHtml(headline)}
                    </div>
                  </td>
                  <td align="right" style="vertical-align:middle;width:48px;">
                    <img src="${escapeHtml(emblemUrl)}" alt="Tuppaman" width="38" height="43" style="display:block;border:0;filter:brightness(0) invert(1);" />
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <tr>
            <td style="padding:32px;">
              <p style="margin:0 0 18px 0;font-size:13px;font-weight:700;letter-spacing:0.06em;text-transform:uppercase;color:${EMAIL_BRAND_TOKENS.accent};">
                ${escapeHtml(kicker)}
              </p>
              ${bodyInnerHtml}
            </td>
          </tr>

          <tr>
            <td style="background-color:${EMAIL_BRAND_TOKENS.surface};padding:24px 32px;border-top:1px solid ${EMAIL_BRAND_TOKENS.border};">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  <td style="font-size:13px;line-height:1.55;color:${EMAIL_BRAND_TOKENS.inkMuted};">
                    <strong style="color:${EMAIL_BRAND_TOKENS.ink};display:block;margin-bottom:2px;">
                      Tuppaman · AI-First Independent Project Management &amp; Delivery
                    </strong>
                    Where instinct meets precision · Namibia, nationwide<br />
                    <a href="mailto:${EMAIL_BRAND_TOKENS.senderAddress}" style="color:${EMAIL_BRAND_TOKENS.accent};text-decoration:none;font-weight:600;">${EMAIL_BRAND_TOKENS.senderAddress}</a>
                    &nbsp;&middot;&nbsp;
                    <a href="tel:+264836764338" style="color:${EMAIL_BRAND_TOKENS.ink};text-decoration:none;font-weight:600;">${EMAIL_BRAND_TOKENS.phoneDisplay}</a>
                    &nbsp;&middot;&nbsp;
                    <a href="${EMAIL_BRAND_TOKENS.webPrimary}" style="color:${EMAIL_BRAND_TOKENS.ink};text-decoration:none;font-weight:600;">tuppaman.tangison.com</a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

export function buildTeamBriefEmail(
  data: ValidatedEnquiry,
  baseUrl: string = EMAIL_BRAND_TOKENS.webPrimary
): { subject: string; html: string; text: string } {
  const isAssessment = data.mode === "assessment";
  const subject = isAssessment
    ? `Project Readiness Brief: ${data.objective || data.projectType} (${data.name})`
    : `Project Enquiry: ${data.projectType} (${data.name})`;

  const rows = isAssessment
    ? [
        { label: "Client name", value: data.name },
        { label: "Phone", value: data.phone },
        { label: "Email", value: data.email || "Not supplied" },
        { label: "Planning objective", value: data.objective || data.projectType },
        { label: "Region", value: data.region },
        { label: "Estimated investment", value: data.investment },
        { label: "Site status", value: data.siteStatus },
        { label: "Funding status", value: data.fundingStatus },
        { label: "Appointed team", value: data.teamStatus },
        { label: "Target operational date", value: data.targetDate },
        { label: "Recommended entry", value: data.recommendationTitle },
      ]
    : [
        { label: "Client name", value: data.name },
        { label: "Phone", value: data.phone },
        { label: "Email", value: data.email || "Not supplied" },
        { label: "Appointment type", value: data.projectType },
      ];

  const messageBlock = data.message
    ? `<div style="margin-top:24px;padding:18px 20px;background-color:${EMAIL_BRAND_TOKENS.bg};border-left:3px solid ${EMAIL_BRAND_TOKENS.accent};border-radius:8px;">
        <p style="margin:0 0 6px 0;font-size:12px;font-weight:700;letter-spacing:0.06em;text-transform:uppercase;color:${EMAIL_BRAND_TOKENS.inkMuted};">
          Project Notes
        </p>
        <p style="margin:0;font-size:14px;line-height:1.65;color:${EMAIL_BRAND_TOKENS.ink};white-space:pre-line;">${escapeHtml(data.message)}</p>
      </div>`
    : "";

  const bodyHtml = `
    <p style="margin:0 0 20px 0;font-size:15px;line-height:1.6;color:${EMAIL_BRAND_TOKENS.inkMuted};">
      A new ${isAssessment ? "structured readiness assessment" : "project brief"} was submitted via Tuppaman (${escapeHtml(EMAIL_BRAND_TOKENS.senderDomain)}).
    </p>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-top:1px solid ${EMAIL_BRAND_TOKENS.border};">
      ${renderRows(rows)}
    </table>
    ${messageBlock}
  `;

  const text = [
    subject,
    "----------------------------------------",
    ...rows.filter((r) => r.value).map((r) => `${r.label}: ${r.value}`),
    data.message ? `\nProject Notes:\n${data.message}` : "",
    "\nSent via Tuppaman (contact@tpm.tangison.com)",
  ]
    .filter(Boolean)
    .join("\n");

  return {
    subject,
    html: wrapBrandedShell(
      isAssessment ? "Readiness Assessment Intake" : "New Project Brief",
      "One team. Complete visibility.",
      bodyHtml,
      baseUrl
    ),
    text,
  };
}

export function buildClientReceiptEmail(
  data: ValidatedEnquiry,
  baseUrl: string = EMAIL_BRAND_TOKENS.webPrimary
): { subject: string; html: string; text: string } {
  const subject = `Brief received: Tuppaman Project Management (${data.name})`;

  const summaryItems = [
    { label: "Reference contact", value: EMAIL_BRAND_TOKENS.senderAddress },
    {
      label: "Mandate focus",
      value: data.mode === "assessment" ? data.objective || data.projectType : data.projectType,
    },
    { label: "Region", value: data.region || "Namibia" },
    {
      label: "Recommended entry",
      value: data.recommendationTitle || "30-minute discovery & scoping review",
    },
  ];

  const bodyHtml = `
    <p style="margin:0 0 16px 0;font-size:15px;line-height:1.65;color:${EMAIL_BRAND_TOKENS.ink};">
      Dear ${escapeHtml(data.name)},
    </p>
    <p style="margin:0 0 20px 0;font-size:15px;line-height:1.65;color:${EMAIL_BRAND_TOKENS.inkMuted};">
      Thank you for submitting your project brief to Tuppaman. Our project leadership team is reviewing your scope inputs and will respond with proposed times for an initial scoping review.
    </p>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-top:1px solid ${EMAIL_BRAND_TOKENS.border};">
      ${renderRows(summaryItems)}
    </table>
    <div style="margin-top:24px;">
      <a href="https://wa.me/264836764338" style="display:inline-block;background-color:${EMAIL_BRAND_TOKENS.ink};color:${EMAIL_BRAND_TOKENS.onDark};text-decoration:none;font-size:13px;font-weight:600;padding:12px 22px;border-radius:999px;">
        Message on WhatsApp
      </a>
    </div>
  `;

  const text = [
    `Dear ${data.name},`,
    "",
    "Thank you for submitting your project brief to Tuppaman. Our project leadership team is reviewing your scope inputs and will respond with proposed times for a scoping call.",
    "",
    ...summaryItems.map((r) => `${r.label}: ${r.value}`),
    "",
    "Tuppaman · Independent Project Management & Delivery",
    `Email: ${EMAIL_BRAND_TOKENS.senderAddress} | Phone: ${EMAIL_BRAND_TOKENS.phoneDisplay}`,
    EMAIL_BRAND_TOKENS.webPrimary,
  ].join("\n");

  return {
    subject,
    html: wrapBrandedShell(
      "Client Acknowledgement",
      "Brief received.",
      bodyHtml,
      baseUrl
    ),
    text,
  };
}
