import { ImageResponse } from "next/og";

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
          backgroundColor: "#000000",
          padding: "64px 72px",
          borderTop: "10px solid #7C2F49",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              width: 44,
              height: 44,
              borderRadius: 10,
              backgroundColor: "#5A1D32",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#F6EFF1",
              fontSize: 26,
              fontWeight: 700,
            }}
          >
            +
          </div>
          <div
            style={{
              fontSize: 22,
              fontWeight: 600,
              color: "#C3B5BA",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
            }}
          >
            Health City Clinic · Badarpur, New Delhi
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div
            style={{
              fontSize: 64,
              fontWeight: 600,
              lineHeight: 1.08,
              color: "#F6EFF1",
              maxWidth: 960,
            }}
          >
            Healthcare, dental care and diagnostics in Badarpur.
          </div>
          <div
            style={{
              fontSize: 26,
              color: "#C3B5BA",
              maxWidth: 880,
              lineHeight: 1.4,
            }}
          >
            General OPD · Health City Dental Clinic · Scanhealth Diagnostics
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "2px solid #392832",
            paddingTop: 24,
            fontSize: 22,
            color: "#F6EFF1",
          }}
        >
          <span>ourclinic.in</span>
          <span style={{ color: "#963D59", fontWeight: 600 }}>
            Open Daily: 8:00 AM – 10:30 PM
          </span>
        </div>
      </div>
    ),
    { ...size }
  );
}
