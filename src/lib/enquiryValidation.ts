export interface EnquiryPayload {
  mode: "quick" | "assessment";
  name: string;
  phone: string;
  email?: string;
  projectType?: string;
  objective?: string;
  region?: string;
  investment?: string;
  siteStatus?: string;
  fundingStatus?: string;
  teamStatus?: string;
  targetDate?: string;
  recommendationTitle?: string;
  message?: string;
  website?: string;
}

export interface ValidatedEnquiry {
  mode: "quick" | "assessment";
  name: string;
  phone: string;
  email: string;
  projectType: string;
  objective: string;
  region: string;
  investment: string;
  siteStatus: string;
  fundingStatus: string;
  teamStatus: string;
  targetDate: string;
  recommendationTitle: string;
  message: string;
}

const RATE_WINDOW_MS = 15 * 60 * 1000;
const RATE_MAX_REQUESTS = 5;
const rateBuckets = new Map<string, number[]>();

function cleanText(val: unknown, maxLen: number): string {
  if (typeof val !== "string") return "";
  return val
    .replace(/[\r\n]+/g, " ")
    .replace(/\u2014/g, ",")
    .trim()
    .slice(0, maxLen);
}

function cleanMultiline(val: unknown, maxLen: number): string {
  if (typeof val !== "string") return "";
  return val
    .replace(/\u2014/g, ",")
    .trim()
    .slice(0, maxLen);
}

export function isValidEmail(value: string): boolean {
  if (!value) return true;
  if (value.length > 160) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);
}

export function validateEnquiryPayload(
  raw: unknown
):
  | { ok: true; data: ValidatedEnquiry; isSpam: false }
  | { ok: true; isSpam: true }
  | { ok: false; error: string } {
  if (!raw || typeof raw !== "object") {
    return { ok: false, error: "Invalid request payload." };
  }

  const record = raw as Record<string, unknown>;
  const honeypot = cleanText(record.website, 120);
  if (honeypot.length > 0) {
    return { ok: true, isSpam: true };
  }

  const mode = record.mode === "assessment" ? "assessment" : "quick";
  const name = cleanText(record.name, 100);
  const phone = cleanText(record.phone, 40);
  const email = cleanText(record.email, 160);
  const message = cleanMultiline(record.message, 2000);

  if (name.length < 2) {
    return { ok: false, error: "Please enter your full name." };
  }
  if (phone.length < 6) {
    return { ok: false, error: "Please enter a valid contact phone number." };
  }
  if (email && !isValidEmail(email)) {
    return { ok: false, error: "Please enter a valid email address." };
  }
  if (mode === "quick" && message.length < 5) {
    return { ok: false, error: "Please include a short note on what needs managing." };
  }

  return {
    ok: true,
    isSpam: false,
    data: {
      mode,
      name,
      phone,
      email,
      projectType: cleanText(record.projectType, 120) || "End-to-End Project Management",
      objective: cleanText(record.objective, 140),
      region: cleanText(record.region, 100),
      investment: cleanText(record.investment, 80),
      siteStatus: cleanText(record.siteStatus, 80),
      fundingStatus: cleanText(record.fundingStatus, 80),
      teamStatus: cleanText(record.teamStatus, 80),
      targetDate: cleanText(record.targetDate, 60) || "To be confirmed",
      recommendationTitle: cleanText(record.recommendationTitle, 140),
      message,
    },
  };
}

export function checkRateLimit(
  ipKey: string,
  nowMs: number = Date.now(),
  store: Map<string, number[]> = rateBuckets
): boolean {
  const key = ipKey || "unknown";
  const prev = store.get(key) || [];
  const active = prev.filter((ts) => nowMs - ts < RATE_WINDOW_MS);
  if (active.length >= RATE_MAX_REQUESTS) {
    store.set(key, active);
    return false;
  }
  active.push(nowMs);
  store.set(key, active);
  return true;
}

export function parseRecipientList(
  raw: string | undefined,
  fallback: string = "thanksiigonda@gmail.com",
  excludeDomain?: string
): string[] {
  const source = (raw || "").trim();
  if (!source) return [fallback];
  const blockedSuffix = excludeDomain ? `@${excludeDomain.toLowerCase()}` : "";
  const parsed = source
    .split(/[,\s;]+/)
    .map((item) => item.trim())
    .filter(
      (item) =>
        item.length > 0 &&
        isValidEmail(item) &&
        (!blockedSuffix || !item.toLowerCase().endsWith(blockedSuffix))
    );
  return parsed.length > 0 ? Array.from(new Set(parsed)) : [fallback];
}
