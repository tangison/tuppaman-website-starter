"use client";

import { useEffect } from "react";
import { SITE_CONTACT } from "@/data/tuppaman";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("[Tuppaman Global Error]", {
      message: error.message,
      digest: error.digest,
    });
  }, [error]);

  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          backgroundColor: "#f6f4ef",
          color: "#140700",
          fontFamily: "system-ui, -apple-system, sans-serif",
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "24px",
        }}
      >
        <main style={{ maxWidth: "560px", width: "100%" }}>
          <p style={{ color: "#9e3b24", fontWeight: 600, fontSize: "14px", marginBottom: "8px" }}>
            TUPPAMAN
          </p>
          <h1 style={{ fontSize: "32px", lineHeight: 1.15, margin: "0 0 12px" }}>
            We hit an unexpected application error.
          </h1>
          <p style={{ color: "#524e4b", fontSize: "15px", lineHeight: 1.6, margin: "0 0 24px" }}>
            Please retry loading the page, or reach our project desk directly at{" "}
            <a href={`mailto:${SITE_CONTACT.email}`} style={{ color: "#9e3b24", fontWeight: 600 }}>
              {SITE_CONTACT.email}
            </a>{" "}
            or {SITE_CONTACT.phoneDisplay}.
          </p>
          <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
            <button
              type="button"
              onClick={() => reset()}
              style={{
                border: "none",
                borderRadius: "999px",
                backgroundColor: "#140700",
                color: "#f6f4ef",
                padding: "12px 24px",
                fontSize: "14px",
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              Reload page
            </button>
            <a
              href="/"
              style={{
                display: "inline-block",
                borderRadius: "999px",
                border: "1px solid rgba(20,7,0,0.2)",
                color: "#140700",
                padding: "12px 24px",
                fontSize: "14px",
                fontWeight: 600,
                textDecoration: "none",
              }}
            >
              Go home
            </a>
          </div>
        </main>
      </body>
    </html>
  );
}
