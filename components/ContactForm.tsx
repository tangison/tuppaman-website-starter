"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/Button";

type InquiryType = "tender" | "partnership" | "technology" | "research" | "other";

type FormState = {
  inquiryType: InquiryType;
  name: string;
  organisation: string;
  email: string;
  phone: string;
  message: string;
  consent: boolean;
  honeypot: string;
};

type Status = "idle" | "submitting" | "success" | "validation" | "server" | "timeout" | "offline";

type FieldErrors = Partial<Record<keyof FormState, string>>;

const initialForm: FormState = {
  inquiryType: "tender",
  name: "",
  organisation: "",
  email: "",
  phone: "",
  message: "",
  consent: false,
  honeypot: "",
};

const inquiryTypeLabels: Record<InquiryType, string> = {
  tender: "Tender inquiry",
  partnership: "Partnership",
  technology: "Technology consultation",
  research: "Research collaboration",
  other: "Other",
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(form: FormState): FieldErrors {
  const errors: FieldErrors = {};
  if (!form.name.trim()) errors.name = "Your name is required.";
  if (!form.email.trim()) {
    errors.email = "An email address is required.";
  } else if (!emailPattern.test(form.email.trim())) {
    errors.email = "Enter a valid email address.";
  }
  if (!form.message.trim()) {
    errors.message = "Tell us what needs to work.";
  } else if (form.message.trim().length < 12) {
    errors.message = "Add a little more detail so we can route this correctly.";
  }
  if (!form.consent) {
    errors.consent = "Consent is required before submitting.";
  }
  return errors;
}

export function ContactForm() {
  const [form, setForm] = useState<FormState>(initialForm);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [submitStartedAt, setSubmitStartedAt] = useState<number | null>(null);

  useEffect(() => {
    const onOnline = () => setStatus((current) => (current === "offline" ? "idle" : current));
    const onOffline = () => setStatus("offline");
    window.addEventListener("online", onOnline);
    window.addEventListener("offline", onOffline);
    return () => {
      window.removeEventListener("online", onOnline);
      window.removeEventListener("offline", onOffline);
    };
  }, []);

  useEffect(() => {
    if (!submitStartedAt) return;
    const timer = window.setTimeout(() => {
      setStatus((current) => (current === "submitting" ? "timeout" : current));
      setSubmitStartedAt(null);
    }, 12000);
    return () => window.clearTimeout(timer);
  }, [submitStartedAt]);

  const update = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (form.honeypot) {
      setStatus("success");
      return;
    }

    if (typeof navigator !== "undefined" && navigator.onLine === false) {
      setStatus("offline");
      return;
    }

    const validationErrors = validate(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus("validation");
      return;
    }

    setErrors({});
    setStatus("submitting");
    setSubmitStartedAt(Date.now());

    try {
      const response = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          inquiryType: form.inquiryType,
          name: form.name,
          organisation: form.organisation,
          email: form.email,
          phone: form.phone,
          message: form.message,
          consent: form.consent,
        }),
      });

      if (response.ok) {
        setStatus("success");
        setForm(initialForm);
        setSubmitStartedAt(null);
        return;
      }

      if (response.status >= 500) {
        setStatus("server");
      } else {
        setStatus("validation");
        setErrors({ message: "The submission was rejected. Review the form and try again." });
      }
      setSubmitStartedAt(null);
    } catch (error) {
      if (typeof navigator !== "undefined" && navigator.onLine === false) {
        setStatus("offline");
      } else {
        setStatus("server");
      }
      setSubmitStartedAt(null);
    }
  };

  if (status === "success") {
    return (
      <div
        className="surface-paper border border-line-light p-8 md:p-10"
        role="status"
        aria-live="polite"
      >
        <p className="eyebrow">Success</p>
        <h2 className="font-display font-bold uppercase tracking-[-0.04em] leading-[1] text-ink text-[clamp(28px,3vw,40px)]">
          Inquiry received.
        </h2>
        <p className="mt-5 text-muted text-[16px] leading-[1.65] max-w-[520px]">
          Thank you. Your inquiry has been recorded locally. A live email or CRM destination is not connected in this build, so the submission was not delivered. Once a verified recipient is configured, this form will route to it.
        </p>
        <p className="mt-4 text-muted text-[14px] leading-[1.65] max-w-[520px]">
          For a real conversation right now, use the verified contact details once they are supplied, or open a new inquiry if you need to add more context.
        </p>
        <Button type="button" variant="ghost" className="mt-6" onClick={() => setStatus("idle")}>
          Submit another inquiry
        </Button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="surface-paper border border-line-light p-8 md:p-10"
      aria-describedby="form-status"
    >
      <p id="form-status" className="sr-only" aria-live="polite">
        {status === "submitting" && "Submitting your inquiry."}
        {status === "validation" && "There are validation errors in the form."}
        {status === "server" && "A server error occurred. Please try again."}
        {status === "timeout" && "The submission timed out. Please try again."}
        {status === "offline" && "You appear to be offline. Reconnect and try again."}
      </p>

      {status === "server" && (
        <div className="mb-6 p-4 border border-bronze/40 bg-bronze/10 text-ink text-[14px]" role="alert">
          A server error occurred while submitting your inquiry. Your message was not delivered. Please try again, or start a fresh inquiry.
        </div>
      )}
      {status === "timeout" && (
        <div className="mb-6 p-4 border border-bronze/40 bg-bronze/10 text-ink text-[14px]" role="alert">
          The submission timed out. This can happen on a slow connection. Please try again.
        </div>
      )}
      {status === "offline" && (
        <div className="mb-6 p-4 border border-bronze/40 bg-bronze/10 text-ink text-[14px]" role="alert">
          You appear to be offline. Reconnect to the network and try again.
        </div>
      )}

      <fieldset className="mb-8">
        <legend className="eyebrow">Inquiry type</legend>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-2">
          {(Object.keys(inquiryTypeLabels) as InquiryType[]).map((type) => {
            const active = form.inquiryType === type;
            return (
              <label
                key={type}
                className={`cursor-pointer text-[12px] md:text-[13px] font-bold uppercase tracking-[0.04em] text-center px-3 py-3 border rounded-full transition-colors ${
                  active
                    ? "bg-ink text-bone border-ink"
                    : "border-line-light text-ink hover:bg-bone"
                }`}
              >
                <input
                  type="radio"
                  name="inquiryType"
                  value={type}
                  checked={active}
                  onChange={() => update("inquiryType", type)}
                  className="sr-only"
                />
                {inquiryTypeLabels[type]}
              </label>
            );
          })}
        </div>
      </fieldset>

      <div className="grid md:grid-cols-2 gap-6 mb-6">
        <Field
          id="name"
          label="Name"
          required
          value={form.name}
          onChange={(value) => update("name", value)}
          error={errors.name}
          autoComplete="name"
        />
        <Field
          id="organisation"
          label="Organisation"
          value={form.organisation}
          onChange={(value) => update("organisation", value)}
          autoComplete="organization"
        />
        <Field
          id="email"
          label="Email"
          type="email"
          required
          value={form.email}
          onChange={(value) => update("email", value)}
          error={errors.email}
          autoComplete="email"
        />
        <Field
          id="phone"
          label="Phone"
          type="tel"
          value={form.phone}
          onChange={(value) => update("phone", value)}
          autoComplete="tel"
        />
      </div>

      <div className="mb-6">
        <label htmlFor="message" className="block eyebrow">
          Message <span aria-hidden="true">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={6}
          value={form.message}
          onChange={(event) => update("message", event.target.value)}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "message-error" : undefined}
          className={`w-full px-4 py-3 bg-bone border ${
            errors.message ? "border-bronze" : "border-line-light"
          } text-ink text-[15px] leading-[1.55] focus:outline-none focus:border-ink resize-y min-h-[160px]`}
        />
        {errors.message ? (
          <p id="message-error" className="mt-2 text-bronze-deep text-[13px]" role="alert">
            {errors.message}
          </p>
        ) : null}
      </div>

      <div className="mb-6">
        <label className="flex items-start gap-3 cursor-pointer">
          <input
            type="checkbox"
            name="consent"
            checked={form.consent}
            onChange={(event) => update("consent", event.target.checked)}
            aria-invalid={Boolean(errors.consent)}
            aria-describedby={errors.consent ? "consent-error" : undefined}
            className="mt-1 w-5 h-5 accent-bronze"
          />
          <span className="text-[14px] leading-[1.55] text-muted">
            I consent to Tuppaman storing the information in this form for the purpose of responding to this inquiry. This does not create a contract, tender award or procurement obligation. See the{" "}
            <a href="/privacy" className="underline underline-offset-4 hover:text-bronze">
              Privacy notice
            </a>{" "}
            and{" "}
            <a href="/terms" className="underline underline-offset-4 hover:text-bronze">
              Terms
            </a>
            .
          </span>
        </label>
        {errors.consent ? (
          <p id="consent-error" className="mt-2 text-bronze-deep text-[13px]" role="alert">
            {errors.consent}
          </p>
        ) : null}
      </div>

      <div aria-hidden="true" className="absolute overflow-hidden h-0 w-0">
        <label>
          Leave this field empty
          <input
            type="text"
            name="company"
            tabIndex={-1}
            autoComplete="off"
            value={form.honeypot}
            onChange={(event) => update("honeypot", event.target.value)}
          />
        </label>
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <Button type="submit" variant="bronze" wide disabled={status === "submitting"}>
          {status === "submitting" ? "Sending" : "Start an inquiry"}
        </Button>
        {status === "submitting" ? (
          <span
            className="inline-block w-5 h-5 border-2 border-bronze border-t-transparent rounded-full animate-spin"
            aria-hidden="true"
          />
        ) : null}
        <p className="text-muted text-[12px]">
          Submitting this form does not create a contract or tender award.
        </p>
      </div>
    </form>
  );
}

type FieldProps = {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  required?: boolean;
  type?: string;
  error?: string;
  autoComplete?: string;
};

function Field({ id, label, value, onChange, required, type = "text", error, autoComplete }: FieldProps) {
  return (
    <div>
      <label htmlFor={id} className="block eyebrow">
        {label} {required ? <span aria-hidden="true">*</span> : null}
      </label>
      <input
        id={id}
        name={id}
        type={type}
        value={value}
        required={required}
        autoComplete={autoComplete}
        onChange={(event) => onChange(event.target.value)}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        className={`w-full px-4 py-3 bg-bone border ${
          error ? "border-bronze" : "border-line-light"
        } text-ink text-[15px] focus:outline-none focus:border-ink`}
      />
      {error ? (
        <p id={`${id}-error`} className="mt-2 text-bronze-deep text-[13px]" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}
