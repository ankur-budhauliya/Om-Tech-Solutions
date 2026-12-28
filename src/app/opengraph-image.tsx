import { readFileSync } from "node:fs";
import path from "node:path";
import { ImageResponse } from "next/og";
import { SITE } from "@/data/site";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

function getBrandLogoDataUri(): string {
  const svgPath = path.join(
    process.cwd(),
    "public",
    "brand",
    "om-tech-logo-dark.svg"
  );
  const svg = readFileSync(svgPath);
  return `data:image/svg+xml;base64,${svg.toString("base64")}`;
}

export default function OpenGraphImage() {
  const logoSrc = getBrandLogoDataUri();

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#101B2D",
          padding: "72px",
          color: "#FFFFFF",
          fontFamily: "sans-serif",
          backgroundImage:
            "linear-gradient(to right, rgba(96,165,250,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(96,165,250,0.08) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center" }}>
          <img
            src={logoSrc}
            alt="OM Tech Solutions"
            width={340}
            height={82}
            style={{ objectFit: "contain" }}
          />
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "20px",
            maxWidth: "880px",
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
            Technology That Moves Business Forward.
          </div>
          <div
            style={{
              fontSize: "24px",
              color: "rgba(255,255,255,0.75)",
              lineHeight: 1.45,
            }}
          >
            {SITE.tagline}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: "24px",
            fontSize: "16px",
            color: "#60A5FA",
          }}
        >
          <span>Liferay Solutions</span>
          <span>·</span>
          <span>Big Data &amp; Analytics</span>
          <span>·</span>
          <span>ERP</span>
          <span>·</span>
          <span>Mobile &amp; Custom Software</span>
        </div>
      </div>
    ),
    size
  );
}
