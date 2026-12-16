"use client";

import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { ArrowUpRight, CheckCircle2, Compass, Loader2, Mail, Phone, X } from "lucide-react";
import {
  INVESTMENT_BRACKETS,
  NAMIBIAN_REGIONS,
  PLANNING_OBJECTIVES,
  PROJECT_TYPES,
  SITE_CONTACT,
} from "@/data/tuppaman";

interface EnquiryContextValue {
  openEnquiry: (defaultSector?: string) => void;
}

const EnquiryContext = createContext<EnquiryContextValue | null>(null);

export function useEnquiry() {
  const ctx = useContext(EnquiryContext);
  if (!ctx) {
    throw new Error("useEnquiry must be used inside EnquiryProvider");
  }
  return ctx;
}

interface EnquiryFormProps {
  initialType?: string;
  initialMode?: "quick" | "assessment";
  onSuccess?: () => void;
}

export function EnquiryForm({
  initialType = "End-to-End Project Management",
  initialMode = "quick",
}: EnquiryFormProps) {
  const [mode, setMode] = useState<"quick" | "assessment">(initialMode);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [website, setWebsite] = useState("");
  const [projectType, setProjectType] = useState(initialType);
  const [message, setMessage] = useState("");

  const [objective, setObjective] = useState<string>(PLANNING_OBJECTIVES[0]);
  const [region, setRegion] = useState<string>(NAMIBIAN_REGIONS[0]);
  const [investment, setInvestment] = useState<string>(INVESTMENT_BRACKETS[1]);
  const [siteStatus, setSiteStatus] = useState("Site secured");
  const [fundingStatus, setFundingStatus] = useState("Capital approved");
  const [teamStatus, setTeamStatus] = useState("No consultants or contractors yet");
  const [targetDate, setTargetDate] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<{
    name?: string;
    phone?: string;
    email?: string;
    message?: string;
  }>({});
  const [sentResult, setSentResult] = useState<{
    receiptSent: boolean;
    id?: string;
  } | null>(null);
  const [draftUrl, setDraftUrl] = useState<string | null>(null);
  const [whatsappUrl, setWhatsappUrl] = useState<string>(SITE_CONTACT.whatsappHref);

  function validateField(field: "name" | "phone" | "email" | "message", rawValue: string) {
    const val = rawValue.trim();
    let msg: string | undefined;
    if (field === "name" && val.length > 0 && val.length < 2) {
      msg = "Please enter at least 2 characters for your full name.";
    } else if (field === "phone" && val.length > 0 && val.length < 6) {
      msg = "Please enter a valid contact phone number (at least 6 digits).";
    } else if (field === "email" && val.length > 0 && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val)) {
      msg = "Please enter a valid email address (for example, name@company.com).";
    } else if (field === "message" && mode === "quick" && val.length > 0 && val.length < 5) {
      msg = "Please include a brief note on what needs managing.";
    }
    setFieldErrors((prev) => ({ ...prev, [field]: msg }));
  }

  useEffect(() => {
    setProjectType(initialType);
  }, [initialType]);

  function getRecommendedEntry(): { title: string; note: string } {
    if (objective.toLowerCase().includes("recover")) {
      return {
        title: "Recommended start: Project Recovery & Health Check",
        note: "Immediate status audit, cost-to-complete estimate, and bottleneck schedule.",
      };
    }
    if (region.toLowerCase().includes("remote")) {
      return {
        title: "Recommended start: Independent Client Representation",
        note: "Local eyes on the ground in Namibia with weekly budget and photo reporting.",
      };
    }
    if (siteStatus !== "Site secured" || fundingStatus !== "Capital approved") {
      return {
        title: "Recommended start: Project Readiness Assessment (From N$5,000)",
        note: "Confirm feasibility, approvals, key risks, and budget clarity before mobilizing.",
      };
    }
    if (teamStatus === "No consultants or contractors yet") {
      return {
        title: "Recommended start: Project Execution Plan (From N$15,000)",
        note: "Define scope, procurement sequence, specialist appointments, and programme.",
      };
    }
    return {
      title: "Recommended start: End-to-End Management or Monthly Oversight",
      note: "Structured interface coordination, cost visibility, and operational handover.",
    };
  }

  const recommendation = getRecommendedEntry();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const cleanName = name.trim();
    const cleanPhone = phone.trim();
    const cleanEmail = email.trim();
    const cleanMessage = message.trim();

    if (cleanName.length < 2) {
      setFieldErrors((prev) => ({ ...prev, name: "Please enter your full name." }));
      setError("Please enter your full name.");
      return;
    }
    if (cleanPhone.length < 6) {
      setFieldErrors((prev) => ({ ...prev, phone: "Please enter a valid contact phone number." }));
      setError("Please enter a valid contact phone number.");
      return;
    }
    if (cleanEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(cleanEmail)) {
      setFieldErrors((prev) => ({ ...prev, email: "Please enter a valid email address." }));
      setError("Please enter a valid email address.");
      return;
    }
    if (mode === "quick" && cleanMessage.length < 5) {
      setFieldErrors((prev) => ({ ...prev, message: "Please include a short note on what needs managing." }));
      setError("Please include a short note on what needs managing.");
      return;
    }

    setFieldErrors({});
    setError(null);
    setSentResult(null);
    setSubmitting(true);

    const subject =
      mode === "assessment"
        ? `Project assessment: ${objective} in ${region} (${cleanName})`
        : `Project enquiry: ${projectType} (${cleanName})`;

    const bodyLines =
      mode === "assessment"
        ? [
            `Name: ${cleanName}`,
            `Phone: ${cleanPhone}`,
            cleanEmail ? `Email: ${cleanEmail}` : "",
            `Planning objective: ${objective}`,
            `Location: ${region}`,
            `Estimated investment: ${investment}`,
            `Site status: ${siteStatus}`,
            `Funding status: ${fundingStatus}`,
            `Appointed team: ${teamStatus}`,
            `Target operational date: ${targetDate || "To be confirmed"}`,
            `Recommended entry: ${recommendation.title}`,
            "",
            cleanMessage ? `Primary concern / notes:\n${cleanMessage}` : "",
          ]
            .filter(Boolean)
            .join("\n")
        : [
            `Name: ${cleanName}`,
            `Phone: ${cleanPhone}`,
            cleanEmail ? `Email: ${cleanEmail}` : "",
            `Appointment type: ${projectType}`,
            "",
            cleanMessage,
          ]
            .filter(Boolean)
            .join("\n");

    const mailto = `mailto:${SITE_CONTACT.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(bodyLines)}`;

    const waText =
      mode === "assessment"
        ? `Hello Tuppaman, my name is ${cleanName} (${cleanPhone}). Planning: ${objective} in ${region} (${investment}). Site: ${siteStatus}, Funding: ${fundingStatus}, Team: ${teamStatus}. ${cleanMessage}`
        : `Hello Tuppaman, my name is ${cleanName} (${cleanPhone}). Appointment: ${projectType}. ${cleanMessage}`;

    const waLink = `${SITE_CONTACT.whatsappHref}?text=${encodeURIComponent(waText)}`;
    setDraftUrl(mailto);
    setWhatsappUrl(waLink);

    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode,
          name: cleanName,
          phone: cleanPhone,
          email: cleanEmail,
          website,
          projectType,
          objective,
          region,
          investment,
          siteStatus,
          fundingStatus,
          teamStatus,
          targetDate,
          recommendationTitle: recommendation.title,
          message: cleanMessage,
        }),
      });

      const payload = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        id?: string;
        receiptSent?: boolean;
        configured?: boolean;
        error?: string;
      };

      if (response.ok && payload.ok) {
        setSentResult({
          receiptSent: Boolean(payload.receiptSent),
          id: payload.id,
        });
        setSubmitting(false);
        return;
      }

      if (response.status === 400 || response.status === 429) {
        setError(payload.error || "Please check your inputs and try again.");
        setSubmitting(false);
        return;
      }
    } catch {
      // Network/local offline falls through to mailto fallback below
    }

    setSubmitting(false);
    const anchor = document.createElement("a");
    anchor.href = mailto;
    anchor.click();
  }

  return (
    <form onSubmit={handleSubmit} data-testid="enquiry-form" className="space-y-5" noValidate>
      <div
        role="tablist"
        aria-label="Enquiry mode"
        className="inline-flex rounded-full bg-[var(--surface)] p-1 border border-[var(--border)] max-w-full overflow-x-auto"
      >
        <button
          type="button"
          role="tab"
          aria-selected={mode === "quick"}
          onClick={() => {
            setMode("quick");
            setError(null);
            setSentResult(null);
          }}
          className={`rounded-full px-4 py-1.5 text-ui-sm font-medium whitespace-nowrap transition-[background-color,color] duration-150 cursor-pointer ${
            mode === "quick"
              ? "bg-[var(--accent)] text-[var(--surface-elevated)]"
              : "text-[var(--ink-muted)] hover:text-[var(--ink)]"
          }`}
        >
          Quick brief
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={mode === "assessment"}
          onClick={() => {
            setMode("assessment");
            setError(null);
            setSentResult(null);
          }}
          className={`rounded-full px-4 py-1.5 text-ui-sm font-medium whitespace-nowrap transition-[background-color,color] duration-150 cursor-pointer ${
            mode === "assessment"
              ? "bg-[var(--accent)] text-[var(--surface-elevated)]"
              : "text-[var(--ink-muted)] hover:text-[var(--ink)]"
          }`}
        >
          Readiness assessment
        </button>
      </div>

      <div aria-hidden="true" className="hidden">
        <label>
          Website
          <input
            type="text"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
          />
        </label>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <label className="block space-y-1.5">
          <span className="block text-ui-sm font-medium text-[var(--ink)]">
            Your name
          </span>
          <input
            type="text"
            name="name"
            autoComplete="name"
            required
            maxLength={100}
            value={name}
            aria-invalid={Boolean(fieldErrors.name)}
            aria-describedby={fieldErrors.name ? "enquiry-name-error" : undefined}
            onBlur={(e) => validateField("name", e.target.value)}
            onChange={(e) => {
              setName(e.target.value);
              if (fieldErrors.name) setFieldErrors((prev) => ({ ...prev, name: undefined }));
            }}
            placeholder="Full name"
            className="w-full rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--surface-elevated)] px-3.5 py-2.5 text-body text-[var(--ink)] placeholder:text-[var(--ink-muted)]/70 transition-[border-color] duration-200 focus:border-[var(--ink)]"
          />
          {fieldErrors.name && (
            <span id="enquiry-name-error" className="block text-ui-sm text-[var(--accent)]">
              {fieldErrors.name}
            </span>
          )}
        </label>

        <label className="block space-y-1.5">
          <span className="block text-ui-sm font-medium text-[var(--ink)]">
            Phone number
          </span>
          <input
            type="tel"
            inputMode="tel"
            name="phone"
            autoComplete="tel"
            required
            maxLength={35}
            value={phone}
            aria-invalid={Boolean(fieldErrors.phone)}
            aria-describedby={fieldErrors.phone ? "enquiry-phone-error" : undefined}
            onBlur={(e) => validateField("phone", e.target.value)}
            onChange={(e) => {
              setPhone(e.target.value);
              if (fieldErrors.phone) setFieldErrors((prev) => ({ ...prev, phone: undefined }));
            }}
            placeholder="+264 81 ..."
            className="w-full rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--surface-elevated)] px-3.5 py-2.5 text-body text-[var(--ink)] placeholder:text-[var(--ink-muted)]/70 tabular transition-[border-color] duration-200 focus:border-[var(--ink)]"
          />
          {fieldErrors.phone && (
            <span id="enquiry-phone-error" className="block text-ui-sm text-[var(--accent)]">
              {fieldErrors.phone}
            </span>
          )}
        </label>

        <label className="block space-y-1.5">
          <span className="block text-ui-sm font-medium text-[var(--ink)]">
            Email (for receipt)
          </span>
          <input
            type="email"
            inputMode="email"
            name="email"
            autoComplete="email"
            maxLength={160}
            value={email}
            aria-invalid={Boolean(fieldErrors.email)}
            aria-describedby={fieldErrors.email ? "enquiry-email-error" : undefined}
            onBlur={(e) => validateField("email", e.target.value)}
            onChange={(e) => {
              setEmail(e.target.value);
              if (fieldErrors.email) setFieldErrors((prev) => ({ ...prev, email: undefined }));
            }}
            placeholder="you@company.com"
            className="w-full rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--surface-elevated)] px-3.5 py-2.5 text-body text-[var(--ink)] placeholder:text-[var(--ink-muted)]/70 transition-[border-color] duration-200 focus:border-[var(--ink)]"
          />
          {fieldErrors.email && (
            <span id="enquiry-email-error" className="block text-ui-sm text-[var(--accent)]">
              {fieldErrors.email}
            </span>
          )}
        </label>
      </div>

      {mode === "quick" ? (
        <label className="block space-y-1.5">
          <span className="block text-ui-sm font-medium text-[var(--ink)]">
            Service or industry
          </span>
          <select
            name="type"
            value={projectType}
            onChange={(e) => setProjectType(e.target.value)}
            className="w-full rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--surface-elevated)] px-3.5 py-2.5 text-body text-[var(--ink)] transition-[border-color] duration-200 focus:border-[var(--ink)]"
          >
            {PROJECT_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </label>
      ) : (
        <div className="space-y-4 pt-1">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="block space-y-1.5">
              <span className="block text-ui-sm font-medium text-[var(--ink)]">
                What are you planning?
              </span>
              <select
                value={objective}
                onChange={(e) => setObjective(e.target.value)}
                className="w-full rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--surface-elevated)] px-3.5 py-2.5 text-body text-[var(--ink)] transition-[border-color] duration-200 focus:border-[var(--ink)]"
              >
                {PLANNING_OBJECTIVES.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </label>

            <label className="block space-y-1.5">
              <span className="block text-ui-sm font-medium text-[var(--ink)]">
                Project location
              </span>
              <select
                value={region}
                onChange={(e) => setRegion(e.target.value)}
                className="w-full rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--surface-elevated)] px-3.5 py-2.5 text-body text-[var(--ink)] transition-[border-color] duration-200 focus:border-[var(--ink)]"
              >
                {NAMIBIAN_REGIONS.map((loc) => (
                  <option key={loc} value={loc}>
                    {loc}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="block space-y-1.5">
              <span className="block text-ui-sm font-medium text-[var(--ink)]">
                Estimated investment
              </span>
              <select
                value={investment}
                onChange={(e) => setInvestment(e.target.value)}
                className="w-full rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--surface-elevated)] px-3.5 py-2.5 text-body text-[var(--ink)] tabular transition-[border-color] duration-200 focus:border-[var(--ink)]"
              >
                {INVESTMENT_BRACKETS.map((bracket) => (
                  <option key={bracket} value={bracket}>
                    {bracket}
                  </option>
                ))}
              </select>
            </label>

            <label className="block space-y-1.5">
              <span className="block text-ui-sm font-medium text-[var(--ink)]">
                Site status
              </span>
              <select
                value={siteStatus}
                onChange={(e) => setSiteStatus(e.target.value)}
                className="w-full rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--surface-elevated)] px-3.5 py-2.5 text-body text-[var(--ink)] transition-[border-color] duration-200 focus:border-[var(--ink)]"
              >
                <option value="Site secured">Yes, site or property secured</option>
                <option value="Identifying site">Still identifying a site</option>
                <option value="Existing premises">Upgrading existing premises</option>
              </select>
            </label>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <label className="block space-y-1.5">
              <span className="block text-ui-sm font-medium text-[var(--ink)]">
                Funding status
              </span>
              <select
                value={fundingStatus}
                onChange={(e) => setFundingStatus(e.target.value)}
                className="w-full rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--surface-elevated)] px-3.5 py-2.5 text-body text-[var(--ink)] transition-[border-color] duration-200 focus:border-[var(--ink)]"
              >
                <option value="Capital approved">Capital approved</option>
                <option value="Securing finance">Securing financing</option>
                <option value="Early assessment">Early feasibility stage</option>
              </select>
            </label>

            <label className="block space-y-1.5">
              <span className="block text-ui-sm font-medium text-[var(--ink)]">
                Professionals appointed?
              </span>
              <select
                value={teamStatus}
                onChange={(e) => setTeamStatus(e.target.value)}
                className="w-full rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--surface-elevated)] px-3.5 py-2.5 text-body text-[var(--ink)] transition-[border-color] duration-200 focus:border-[var(--ink)]"
              >
                <option value="No consultants or contractors yet">None yet</option>
                <option value="Consultants appointed only">Consultants only</option>
                <option value="Contractor already active">Contractor active</option>
              </select>
            </label>

            <label className="block space-y-1.5">
              <span className="block text-ui-sm font-medium text-[var(--ink)]">
                Target operational date
              </span>
              <input
                type="text"
                maxLength={50}
                value={targetDate}
                onChange={(e) => setTargetDate(e.target.value)}
                placeholder="e.g. Q4 2026"
                className="w-full rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--surface-elevated)] px-3.5 py-2.5 text-body text-[var(--ink)] placeholder:text-[var(--ink-muted)]/70 transition-[border-color] duration-200 focus:border-[var(--ink)]"
              />
            </label>
          </div>

          <div className="rounded-[var(--radius-md)] border border-[var(--semantic-info-border)] bg-[var(--semantic-info-bg)] p-4 space-y-1.5">
            <div className="flex items-center gap-2 text-ui-sm font-semibold text-[var(--semantic-info)]">
              <Compass className="w-4 h-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
              <span>{recommendation.title}</span>
            </div>
            <p className="text-ui-sm text-[var(--ink-muted)]">
              {recommendation.note}
            </p>
          </div>
        </div>
      )}

      <label className="block space-y-1.5">
        <span className="block text-ui-sm font-medium text-[var(--ink)]">
          {mode === "assessment" ? "Biggest concern or project notes" : "Short message"}
        </span>
        <textarea
          name="message"
          rows={3}
          required={mode === "quick"}
          maxLength={2000}
          value={message}
          aria-invalid={Boolean(fieldErrors.message)}
          aria-describedby={fieldErrors.message ? "enquiry-message-error" : undefined}
          onBlur={(e) => validateField("message", e.target.value)}
          onChange={(e) => {
            setMessage(e.target.value);
            if (fieldErrors.message) setFieldErrors((prev) => ({ ...prev, message: undefined }));
          }}
          placeholder={
            mode === "assessment"
              ? "What is your biggest concern (cost overruns, contractor coordination, approvals, remote oversight)?"
              : "What needs managing? Where is the project located?"
          }
          className="w-full rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--surface-elevated)] px-3.5 py-2.5 text-body text-[var(--ink)] placeholder:text-[var(--ink-muted)]/70 transition-[border-color] duration-200 focus:border-[var(--ink)]"
        />
        {fieldErrors.message && (
          <span id="enquiry-message-error" className="block text-ui-sm text-[var(--accent)]">
            {fieldErrors.message}
          </span>
        )}
      </label>

      {error && (
        <p role="alert" className="text-ui-sm font-medium text-[var(--accent)]">
          {error}
        </p>
      )}

      <div className="pt-1 flex flex-wrap items-center gap-4">
        <button
          type="submit"
          data-testid="enquiry-submit"
          disabled={submitting}
          className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-6 py-3.5 text-ui-sm font-semibold text-[var(--surface-elevated)] transition-[background-color,transform,opacity] duration-200 ease-[var(--ease-out-expo)] hover:bg-[var(--accent-hover)] active:scale-[0.99] disabled:opacity-65 whitespace-nowrap shrink-0 cursor-pointer"
        >
          {submitting ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
              <span>Sending brief...</span>
            </>
          ) : (
            <>
              <span>
                {mode === "assessment" ? "Submit readiness brief" : "Send project brief"}
              </span>
              <ArrowUpRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
            </>
          )}
        </button>

        <p className="text-ui-sm text-[var(--ink-muted)] max-w-[38ch]">
          No obligation · Direct reply from Tangi&apos;s project desk via {SITE_CONTACT.email} within 1 business day.
        </p>
      </div>

      {sentResult && (
        <div
          role="status"
          data-testid="enquiry-status"
          className="rounded-[var(--radius-md)] border border-[var(--semantic-success-border)] bg-[var(--semantic-success-bg)] p-4 space-y-1.5"
        >
          <div className="flex items-center gap-2 text-ui-sm font-semibold text-[var(--semantic-success)]">
            <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Brief delivered to {SITE_CONTACT.email}</span>
          </div>
          <p className="text-ui-sm text-[var(--ink)]">
            {sentResult.receiptSent
              ? `We have also emailed a confirmation copy from ${SITE_CONTACT.email} to ${email.trim()}.`
              : "Our team has received your project brief and will follow up shortly."}
          </p>
        </div>
      )}

      {!sentResult && draftUrl && (
        <div
          role="status"
          className="rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--surface)] p-4 space-y-2"
        >
          <div className="flex items-center gap-2 text-ui-sm font-semibold text-[var(--ink)]">
            <Mail className="w-4 h-4 text-[var(--accent)] shrink-0" aria-hidden="true" />
            <span>Email draft prepared for {SITE_CONTACT.email}</span>
          </div>
          <p className="text-ui-sm text-[var(--ink-muted)]">
            If your mail app did not open automatically,{" "}
            <a
              href={draftUrl}
              className="font-semibold text-[var(--ink)] underline underline-offset-4 hover:text-[var(--accent)]"
            >
              open email draft
            </a>
            .
          </p>
        </div>
      )}

      <p className="text-ui-sm text-[var(--ink-muted)] pt-2 border-t border-[var(--border)]">
        Direct:{" "}
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-[var(--ink)] underline underline-offset-4 hover:text-[var(--accent)]"
        >
          WhatsApp
        </a>{" "}
        or{" "}
        <a
          href={SITE_CONTACT.phoneHref}
          className="inline-flex items-center gap-1 font-semibold text-[var(--ink)] underline underline-offset-4 hover:text-[var(--accent)] tabular"
        >
          <Phone className="w-3.5 h-3.5" aria-hidden="true" />
          {SITE_CONTACT.phoneDisplay}
        </a>
      </p>
    </form>
  );
}

export function EnquiryProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedSector, setSelectedSector] = useState(
    "End-to-End Project Management"
  );
  const dialogPanelRef = useRef<HTMLDivElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const openEnquiry = useCallback((defaultSector?: string) => {
    previousFocusRef.current = document.activeElement as HTMLElement | null;
    setSelectedSector(defaultSector || "End-to-End Project Management");
    setIsOpen(true);
  }, []);

  const closeEnquiry = useCallback(() => {
    setIsOpen(false);
    window.requestAnimationFrame(() => {
      previousFocusRef.current?.focus();
    });
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const panel = dialogPanelRef.current;
    const focusables = panel
      ? Array.from(
          panel.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        )
      : [];

    if (focusables.length > 0) {
      focusables[0].focus();
    }

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeEnquiry();
        return;
      }
      if (e.key === "Tab" && panel) {
        const items = Array.from(
          panel.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        );
        if (items.length === 0) return;
        const first = items[0];
        const last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [isOpen, closeEnquiry]);

  return (
    <EnquiryContext.Provider value={{ openEnquiry }}>
      {children}

      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[var(--surface-dark)]/65 backdrop-blur-xs"
          role="dialog"
          data-testid="enquiry-dialog"
          aria-modal="true"
          aria-labelledby="enquiry-dialog-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeEnquiry();
          }}
        >
          <div
            ref={dialogPanelRef}
            className="w-full max-w-2xl rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--bg)] p-6 sm:p-8 shadow-2xl max-h-[92vh] overflow-y-auto animate-stage"
          >
            <div className="flex items-start justify-between gap-4 pb-5 border-b border-[var(--border)]">
              <div>
                <h2
                  id="enquiry-dialog-title"
                  className="text-heading font-semibold text-[var(--ink)]"
                >
                  Start your project.
                </h2>
                <p className="text-body text-[var(--ink-muted)] mt-1">
                  Send a quick note or run a structured project readiness assessment.
                </p>
              </div>
              <button
                type="button"
                onClick={closeEnquiry}
                aria-label="Close project enquiry"
                className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-[var(--border)] text-[var(--ink)] transition-[background-color,color] duration-200 hover:bg-[var(--ink)] hover:text-[var(--on-dark)] shrink-0 cursor-pointer"
              >
                <X className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
              </button>
            </div>

            <div className="pt-6">
              <EnquiryForm initialType={selectedSector} onSuccess={closeEnquiry} />
            </div>
          </div>
        </div>
      )}
    </EnquiryContext.Provider>
  );
}
