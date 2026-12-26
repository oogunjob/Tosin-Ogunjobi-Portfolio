import { readFile } from "fs/promises";
import path from "path";
import { ImageResponse } from "next/og";

export const alt = "Tosin Ogunjobi, software engineer in Seattle";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OgImage() {
  const photo = await readFile(path.join(process.cwd(), "public/tosin.jpg"), "base64");
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 90px", background: "#F5EFE1", color: "#000" }}>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 104, lineHeight: 1, letterSpacing: -4 }}>TOSIN</div>
          <div style={{ fontSize: 104, lineHeight: 1, letterSpacing: -4 }}>OGUNJOBI</div>
          <div style={{ fontSize: 32, marginTop: 32 }}>Software engineer in Seattle</div>
        </div>
        <div style={{ display: "flex", position: "relative", width: 370, height: 370 }}>
          <div style={{ position: "absolute", left: 20, top: 20, width: 350, height: 350, background: "#F7931A", border: "3px solid #000" }} />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img alt="" src={`data:image/jpeg;base64,${photo}`} width={350} height={350} style={{ position: "absolute", border: "3px solid #000" }} />
        </div>
      </div>
    ),
    size
  );
}
