import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";

export const runtime = "nodejs";

export const alt = "Moataz Akram, Senior iOS Software Engineer. NEO for Saudi National Bank and My Vodafone UK.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/* The card shown when the link is shared on LinkedIn, WhatsApp or email.
   Without it the site-wide card (Ahmed's) would be used for Moataz's page. */
export default async function OG() {
  const file = (name: string) => readFile(path.join(process.cwd(), "public/moataz", name));
  const [face, ...icons] = await Promise.all(
    ["moataz-akram.jpg", "neo.jpg", "my-vodafone-uk.jpg", "mi-vodafone.jpg", "ana-vodafone.jpg"].map(file),
  );
  const src = (b: Buffer) => `data:image/jpeg;base64,${b.toString("base64")}`;

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 64, background: "#eef2ec", color: "#10201b" }}>
        <div style={{ display: "flex", alignItems: "center" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={src(face)} alt="" width={104} height={104} style={{ width: 104, height: 104, borderRadius: 999, objectFit: "cover", border: "5px solid #fbfcfa" }} />
          <div style={{ display: "flex", flexDirection: "column", marginLeft: 26 }}>
            <div style={{ display: "flex", fontSize: 46, fontWeight: 700, letterSpacing: -1.5 }}>Moataz Akram</div>
            <div style={{ display: "flex", fontSize: 28, color: "#52635c" }}>Senior iOS Software Engineer</div>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 70, fontWeight: 700, letterSpacing: -3, lineHeight: 1.05 }}>iOS apps for banks and telecoms,</div>
          <div style={{ display: "flex", marginTop: 6 }}>
            <div style={{ display: "flex", fontSize: 70, fontWeight: 700, letterSpacing: -3, lineHeight: 1.05, background: "#c6f06a", padding: "0 14px", marginLeft: -14, borderRadius: 10 }}>
              and the frameworks behind them.
            </div>
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex" }}>
            {icons.map((icon, i) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={i} src={src(icon)} alt="" width={76} height={76} style={{ width: 76, height: 76, borderRadius: 17, marginRight: 16 }} />
            ))}
          </div>
          <div style={{ display: "flex", fontSize: 26, color: "#17624a" }}>theakram.ai/moataz-portfolio</div>
        </div>
      </div>
    ),
    size,
  );
}
