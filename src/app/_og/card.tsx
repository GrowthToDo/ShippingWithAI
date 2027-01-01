import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { KEY } from "@/look/key";

export const OG_SIZE = { width: 1200, height: 630 };

const K = "#15101c";
const titleSize = (t: string) => (t.length > 40 ? 82 : t.length > 22 ? 104 : 124);
const keys: [string, string][] = [["#ff5da8", "#ffd91a"], ["#19c5c1", "#ff7a2f"], ["#ffd91a", "#ff5da8"], ["#ff7a2f", "#19c5c1"], ["#9b7bff", "#a8e05f"]];
const key = (ink: string) =>
  `data:image/svg+xml;base64,${Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${KEY.viewBox}" width="200" height="200" fill="none" stroke="${K}" stroke-width="6" stroke-linejoin="round"><path d="${KEY.base}" fill="${ink}"/><path d="${KEY.corners}"/><path d="${KEY.face}" fill="#fff"/><path d="${KEY.bigPlay}" fill="${K}" stroke="none"/></svg>`,
  ).toString("base64")}`;

// Link preview: a row of keys with the page title under it.
export async function renderCard(title: string) {
  const font = await readFile(join(process.cwd(), "src/app/_og/bricolage-800.woff"));
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", backgroundColor: "#fff", color: K, fontFamily: "Bricolage" }}>
        <div style={{ display: "flex", height: 240 }}>
          {keys.map(([wall, ink]) => (
            <div key={wall} style={{ display: "flex", flex: 1, alignItems: "center", justifyContent: "center", backgroundColor: wall }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={key(ink)} width={184} height={184} alt="" />
            </div>
          ))}
        </div>
        <div style={{ display: "flex", flex: 1, flexDirection: "column", justifyContent: "space-between", padding: "34px 56px 40px" }}>
          <div style={{ display: "flex", fontSize: titleSize(title), lineHeight: 0.95, letterSpacing: "-0.05em" }}>{title}</div>
          <div style={{ display: "flex", fontSize: 32 }}>shippingwith.ai</div>
        </div>
      </div>
    ),
    { ...OG_SIZE, fonts: [{ name: "Bricolage", data: font, weight: 800, style: "normal" }] },
  );
}
