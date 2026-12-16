import { ImageResponse } from "next/og";

export const alt =
  "Tuppaman: AI-First Independent Project Management & Delivery across Namibia";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#140700",
          color: "#f6f4ef",
          padding: "64px 72px",
          fontFamily: "system-ui, -apple-system, sans-serif",
          borderBottom: "10px solid #9e3b24",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            width: "100%",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "16px",
            }}
          >
            <div
              style={{
                width: "18px",
                height: "18px",
                borderRadius: "999px",
                backgroundColor: "#d6765c",
              }}
            />
            <span
              style={{
                fontSize: "24px",
                fontWeight: 700,
                letterSpacing: "0.08em",
              }}
            >
              TUPPAMAN
            </span>
          </div>
          <span
            style={{
              fontSize: "20px",
              color: "#d6765c",
              fontWeight: 600,
            }}
          >
            Sister company of Tangison Technologies CC
          </span>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "20px",
            maxWidth: "960px",
          }}
        >
          <div
            style={{
              fontSize: "62px",
              fontWeight: 700,
              lineHeight: 1.08,
              letterSpacing: "-0.025em",
            }}
          >
            From concept to completion. Managed with precision.
          </div>
          <div
            style={{
              fontSize: "26px",
              color: "#c2beb6",
              lineHeight: 1.4,
            }}
          >
            AI-first independent Namibian project management and delivery. Where instinct meets precision.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(246, 244, 239, 0.2)",
            paddingTop: "24px",
            fontSize: "20px",
            color: "#c2beb6",
          }}
        >
          <span>contact@tpm.tangison.com</span>
          <span>Namibia, nationwide</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
