import { ImageResponse } from "next/og";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export const alt =
  "Sirajudeen — I design systems. Then I build all of them myself. Lyncs multi-tenant platform powering Bloom LMS and CaféOps ERP.";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          backgroundColor: "#12161C",
          color: "#E7E5E0",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          fontFamily: "sans-serif",
          position: "relative",
          border: "1px solid #28323F",
        }}
      >
        {/* Subtle top accent bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            fontSize: "20px",
            color: "#98A3B0",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <div
              style={{
                width: "12px",
                height: "12px",
                borderRadius: "999px",
                backgroundColor: "#C98A2E",
              }}
            />
            <span style={{ color: "#E7E5E0", fontWeight: 600 }}>Sirajudeen</span>
          </div>
          <span style={{ fontFamily: "monospace", fontSize: "18px" }}>
            Node.js / PostgreSQL / Redis / BullMQ
          </span>
        </div>

        {/* Main Headline */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "24px",
            maxWidth: "880px",
          }}
        >
          <div
            style={{
              fontSize: "72px",
              lineHeight: 1.02,
              fontWeight: 700,
              letterSpacing: "-0.03em",
              color: "#E7E5E0",
            }}
          >
            I design systems. Then I build all of them myself.
          </div>
          <div
            style={{
              fontSize: "26px",
              lineHeight: 1.4,
              color: "#98A3B0",
              maxWidth: "740px",
            }}
          >
            One developer. One multi-tenant platform. Two products live in two
            countries.
          </div>
        </div>

        {/* Architecture footer strip */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "18px",
            borderTop: "1px solid #28323F",
            paddingTop: "28px",
            fontFamily: "monospace",
            fontSize: "18px",
          }}
        >
          <div
            style={{
              border: "1px solid #C98A2E",
              padding: "10px 18px",
              color: "#E7E5E0",
              backgroundColor: "#181E27",
            }}
          >
            lyncs-core
          </div>
          <div
            style={{ width: "36px", height: "2px", backgroundColor: "#C98A2E" }}
          />
          <div
            style={{
              border: "1px solid #4C7A86",
              padding: "10px 18px",
              color: "#E7E5E0",
            }}
          >
            bloom-lms (gulf)
          </div>
          <div
            style={{ width: "24px", height: "2px", backgroundColor: "#4C7A86" }}
          />
          <div
            style={{
              border: "1px solid #4C7A86",
              padding: "10px 18px",
              color: "#E7E5E0",
            }}
          >
            cafeops-erp (india)
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
