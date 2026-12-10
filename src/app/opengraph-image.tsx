import { ImageResponse } from "next/og"

export const alt = "Halal Shoot — Where Creativity Meets Halal"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        alignItems: "center",
        background:
          "radial-gradient(ellipse at 75% 15%, #b6ff8230, transparent 38%), #050807",
        color: "#f2f1e9",
        display: "flex",
        height: "100%",
        justifyContent: "space-between",
        padding: "72px",
        position: "relative",
        width: "100%",
      }}
    >
      <div
        style={{
          border: "1px solid #b6ff8255",
          height: "490px",
          left: "40px",
          position: "absolute",
          top: "40px",
          width: "1120px",
        }}
      />
      <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
        <div
          style={{
            color: "#b6ff82",
            fontFamily: "monospace",
            fontSize: "20px",
            letterSpacing: "5px",
            textTransform: "uppercase",
          }}
        >
          Creative / Halal / Growth
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            fontSize: "74px",
            fontWeight: 600,
            letterSpacing: "-5px",
            lineHeight: 1.04,
            maxWidth: "820px",
          }}
        >
          Where creativity
          <br />
          meets Halal.
        </div>
        <div style={{ color: "#bdc5bd", fontSize: "24px" }}>
          Shariah-compliant video production · Feni & Dhaka
        </div>
      </div>
      <div
        style={{
          border: "2px solid #b6ff82",
          borderRadius: "50%",
          height: "120px",
          position: "absolute",
          right: "82px",
          top: "70px",
          width: "120px",
        }}
      />
    </div>,
    size
  )
}
