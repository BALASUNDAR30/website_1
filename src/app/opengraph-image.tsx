import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { site } from "@/content/site";

export const alt = site.name;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const logo = `data:image/png;base64,${(await readFile(path.join(process.cwd(), "public", "logo.png"))).toString("base64")}`;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 80, background: "linear-gradient(135deg,#0e2a5a 0%,#2563eb 100%)", color: "#fff" }}>
        <div style={{ display: "flex", alignSelf: "flex-start", background: "#fff", borderRadius: 24, padding: "14px 28px", marginBottom: 40 }}>
          <img src={logo} width={200} height={95} alt="" />
        </div>
        <div style={{ fontSize: 28, color: "#BFDBFE", letterSpacing: 6 }}>RESEARCH · TECHNOLOGY · INTELLIGENCE</div>
        <div style={{ fontSize: 76, fontWeight: 800, marginTop: 24, lineHeight: 1.1 }}>{site.name}</div>
        <div style={{ fontSize: 32, color: "#cbd5e1", marginTop: 24 }}>Bioinformatics · AI & Automation · Web & Analytics</div>
      </div>
    ),
    size,
  );
}
