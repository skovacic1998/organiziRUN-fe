import { ImageResponse } from "next/og";
import { shareImage } from "../lib/seo";

export const alt = shareImage.alt;
export const size = { width: shareImage.width, height: shareImage.height };
export const contentType = shareImage.type;

export default function OpenGraphImage() {
  const ink = "#261e2b";
  const coral = "#df664f";
  const cream = "#fff8ee";

  return new ImageResponse(
    <div
      style={{
        display: "flex",
        width: "100%",
        height: "100%",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "64px 76px",
        background: cream,
        color: ink,
      }}
    >
      <svg
        width="1200"
        height="630"
        viewBox="0 0 1200 630"
        style={{ position: "absolute", top: 0, left: 0 }}
      >
        <g transform="translate(1080 292) rotate(26)" fill="none">
          <path d="M-180 600V0a180 180 0 0 1 360 0v600" stroke={coral} strokeWidth="160" />
          {[140, 180, 220].map((r) => (
            <path
              key={r}
              d={`M-${r} 600V0a${r} ${r} 0 0 1 ${r * 2} 0v600`}
              stroke={cream}
              strokeWidth="3"
            />
          ))}
          <circle cx="-200" cy="210" r="13" fill={ink} />
          <circle cx="-160" cy="185" r="13" fill={cream} />
        </g>
      </svg>
      <div style={{ display: "flex", fontSize: 50, letterSpacing: "-3px", fontWeight: 700 }}>
        organizi<span style={{ color: coral }}>RUN</span>
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          fontSize: 84,
          fontWeight: 700,
          letterSpacing: "-5px",
          lineHeight: 1.05,
        }}
      >
        <span>Organiziraj</span>
        <span>trčanje s ekipom.</span>
      </div>
      <div style={{ fontSize: 36, color: "#715f68", letterSpacing: "-1px" }}>
        Tempo koji radi za sve.
      </div>
    </div>,
    size,
  );
}
