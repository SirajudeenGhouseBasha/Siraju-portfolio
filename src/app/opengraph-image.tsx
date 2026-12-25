import { ImageResponse } from "next/og";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export const alt =
  "Sirajudeen — I design systems. Then I build all of them myself. AI Job Hunter, Sunlight, Alphamax, and AVK Law Chambers.";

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
            TypeScript / PostgreSQL / BullMQ / Next.js
          </span>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "24px",
            maxWidth: "900px",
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
              maxWidth: "780px",
            }}
          >
            Approval-first automation, made-to-order commerce pipelines,
            scroll-driven cinema, and compliance-first web platforms.
          </div>
        </div>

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
            ai-job-hunter
          </div>
          <div
            style={{ width: "24px", height: "2px", backgroundColor: "#C98A2E" }}
          />
          <div
            style={{
              border: "1px solid #4C7A86",
              padding: "10px 18px",
              color: "#E7E5E0",
            }}
          >
            sunlight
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
            alphamax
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
            avklawchambers.in
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
