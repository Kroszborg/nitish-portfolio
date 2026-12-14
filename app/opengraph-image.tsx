import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { site } from "@/content/site";

export const alt = site.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const [regular, bold] = await Promise.all([
    readFile(join(process.cwd(), "assets/atkinson-400.woff")),
    readFile(join(process.cwd(), "assets/atkinson-800.woff")),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px 72px",
          background: "#f4f6fa",
          color: "#151a2d",
          fontFamily: "Atkinson",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 170,
            fontWeight: 800,
            letterSpacing: -6,
            lineHeight: 1,
          }}
        >
          {site.name}
        </div>
        <div style={{ display: "flex", fontSize: 50, lineHeight: 1.3 }}>
          {site.intro}
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Atkinson", data: regular, weight: 400 },
        { name: "Atkinson", data: bold, weight: 800 },
      ],
    },
  );
}
