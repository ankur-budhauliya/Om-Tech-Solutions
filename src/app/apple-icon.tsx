import { readFileSync } from "node:fs";
import path from "node:path";
import { ImageResponse } from "next/og";

export const size = {
  width: 180,
  height: 180,
};

export const contentType = "image/png";

function getBrandMarkDataUri(): string {
  const svgPath = path.join(
    process.cwd(),
    "public",
    "brand",
    "om-tech-mark.svg"
  );
  const svg = readFileSync(svgPath);
  return `data:image/svg+xml;base64,${svg.toString("base64")}`;
}

export default function AppleIcon() {
  const markSrc = getBrandMarkDataUri();

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#FFFFFF",
          padding: "22px",
        }}
      >
        <img
          src={markSrc}
          alt="OM Tech Solutions"
          width={136}
          height={81}
          style={{ objectFit: "contain" }}
        />
      </div>
    ),
    size
  );
}
