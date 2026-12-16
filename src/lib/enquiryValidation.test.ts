import test from "node:test";
import assert from "node:assert/strict";
import { checkRateLimit, parseRecipientList, validateEnquiryPayload } from "./enquiryValidation";
import { buildClientReceiptEmail, buildTeamBriefEmail, escapeHtml } from "./emailTemplate";

test("validates quick enquiry brief cleanly", () => {
  const result = validateEnquiryPayload({
    mode: "quick",
    name: "Tangi Test",
    phone: "+264 81 555 1234",
    email: "client@example.com",
    projectType: "Construction & Infrastructure",
    message: "New warehouse development in Walvis Bay requiring PM oversight.",
  });

  assert.equal(result.ok, true);
  if (result.ok && !result.isSpam) {
    assert.equal(result.data.name, "Tangi Test");
    assert.equal(result.data.email, "client@example.com");
  }
});

test("rejects short names and malformed emails", () => {
  const badName = validateEnquiryPayload({ mode: "quick", name: "A", phone: "0836764338", message: "Test note" });
  assert.equal(badName.ok, false);

  const badEmail = validateEnquiryPayload({
    mode: "quick",
    name: "Valid Name",
    phone: "0836764338",
    email: "not-an-email",
    message: "Test project scope",
  });
  assert.equal(badEmail.ok, false);
});

test("flags populated honeypot field as silent spam", () => {
  const spam = validateEnquiryPayload({
    mode: "quick",
    name: "Bot Name",
    phone: "0836764338",
    message: "Buy links now",
    website: "https://spam.example",
  });

  assert.equal(spam.ok, true);
  if (spam.ok) {
    assert.equal(spam.isSpam, true);
  }
});

test("enforces rate limit of 5 submissions per 15-minute window", () => {
  const store = new Map<string, number[]>();
  const t0 = 1_700_000_000_000;
  for (let i = 0; i < 5; i++) {
    assert.equal(checkRateLimit("10.0.0.1", t0 + i * 1000, store), true);
  }
  assert.equal(checkRateLimit("10.0.0.1", t0 + 6000, store), false);
  assert.equal(checkRateLimit("10.0.0.1", t0 + 16 * 60 * 1000, store), true);
});

test("escapes HTML and avoids em dashes in branded tpm.tangison.com emails", () => {
  assert.equal(escapeHtml('<script>alert("x")</script>'), "&lt;script&gt;alert(&quot;x&quot;)&lt;/script&gt;");

  const parsed = validateEnquiryPayload({
    mode: "assessment",
    name: "Katrina <Owner>",
    phone: "081 234 5678",
    email: "katrina@example.com",
    objective: "Establish a commercial or industrial facility",
    region: "Walvis Bay, Swakopmund & Erongo",
    investment: "N$10 million to N$20 million",
    message: "Timeline control — zero delays",
  });
  assert.equal(parsed.ok, true);
  if (!parsed.ok || parsed.isSpam) return;

  const brief = buildTeamBriefEmail(parsed.data, "https://tuppaman.tangison.com");
  const receipt = buildClientReceiptEmail(parsed.data, "https://tuppaman.tangison.com");

  assert.equal(brief.html.includes("<script>"), false);
  assert.equal(brief.html.includes("&lt;Owner&gt;"), true);
  assert.equal(brief.html.includes("contact@tpm.tangison.com"), true);
  assert.equal(brief.html.includes("\u2014"), false);
  assert.equal(receipt.html.includes("\u2014"), false);
  assert.equal(receipt.html.includes("#9e3b24"), true);
});

test("parses and deduplicates recipient lists with safe fallback", () => {
  assert.deepEqual(parseRecipientList(undefined, "desk@tpm.tangison.com"), ["desk@tpm.tangison.com"]);
  assert.deepEqual(
    parseRecipientList("one@example.com, two@example.com, one@example.com, invalid"),
    ["one@example.com", "two@example.com"]
  );
  assert.deepEqual(
    parseRecipientList("tangi@tpm.tangison.com, thanksiigonda@gmail.com", "thanksiigonda@gmail.com", "tpm.tangison.com"),
    ["thanksiigonda@gmail.com"]
  );
  assert.deepEqual(
    parseRecipientList("contact@tpm.tangison.com", "thanksiigonda@gmail.com", "tpm.tangison.com"),
    ["thanksiigonda@gmail.com"]
  );
});
