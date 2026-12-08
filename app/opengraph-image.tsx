import { ImageResponse } from "next/og";

export const alt =
  "Sarwar Ahmed Sourav — CSE Undergraduate and Aspiring Web Developer";
export const size = { width: 1200, height: 630 };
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
          backgroundColor: "#2B0A12",
          color: "#F3EFE7",
          padding: "64px 72px",
          position: "relative",
          fontFamily: "Georgia, 'Times New Roman', serif",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "linear-gradient(to right, rgba(182,154,104,0.14) 1px, transparent 1px), linear-gradient(to bottom, rgba(182,154,104,0.14) 1px, transparent 1px)",
            backgroundSize: "72px 72px",
          }}
        />

        <div
          style={{
            position: "relative",
            display: "flex",
            justifyContent: "space-between",
            borderBottom: "1px solid rgba(243,239,231,0.2)",
            paddingBottom: "20px",
            fontFamily: "monospace",
            fontSize: 18,
            letterSpacing: "4px",
            color: "#B69A68",
          }}
        >
          <span>PORTFOLIO / MMXXVI</span>
          <span>HABIGANJ · BANGLADESH</span>
        </div>

        <div
          style={{
            position: "relative",
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              fontFamily: "monospace",
              fontSize: 20,
              letterSpacing: "5px",
              color: "#CBB387",
              marginBottom: 24,
            }}
          >
            CSE UNDERGRADUATE / ASPIRING WEB DEVELOPER
          </div>

          <div style={{ fontSize: 96, lineHeight: 0.98, letterSpacing: "-2px" }}>
            Sarwar Ahmed
          </div>
          <div
            style={{
              fontSize: 96,
              lineHeight: 1.02,
              letterSpacing: "-2px",
              fontStyle: "italic",
              color: "#CBB387",
            }}
          >
            Sourav
          </div>

          <div
            style={{
              marginTop: 34,
              display: "flex",
              alignItems: "center",
              gap: 16,
            }}
          >
            <div style={{ width: 72, height: 1, backgroundColor: "#B69A68" }} />
            <div
              style={{
                fontFamily: "monospace",
                fontSize: 19,
                letterSpacing: "3px",
                color: "rgba(243,239,231,0.7)",
              }}
            >
              BUILDING IDEAS. ENGINEERING DIGITAL EXPERIENCES.
            </div>
          </div>
        </div>

        <div
          style={{
            position: "relative",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            borderTop: "1px solid rgba(243,239,231,0.2)",
            paddingTop: "20px",
            fontFamily: "monospace",
            fontSize: 17,
            letterSpacing: "3px",
            color: "rgba(243,239,231,0.65)",
          }}
        >
          <span>WEB / PROGRAMMING / DESIGN</span>
          <span style={{ color: "#B69A68" }}>SA</span>
        </div>
      </div>
    ),
    size,
  );
}
