import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { site } from "@/content/site";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default async function AppleIcon() {
  const bold = await readFile(join(process.cwd(), "assets/atkinson-800.woff"));
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#0b0d10",
          color: "#3ddc97",
          fontSize: 96,
          fontWeight: 800,
          letterSpacing: -3,
        }}
      >
        {site.initials}
      </div>
    ),
    { ...size, fonts: [{ name: "Atkinson", data: bold, weight: 800 }] },
  );
}
