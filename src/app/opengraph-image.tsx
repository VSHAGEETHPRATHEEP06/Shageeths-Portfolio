import { ImageResponse } from "next/og";
import { ogAssets } from "@/lib/og";
import { hero, site } from "@/content/site";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = `${site.name}, ${site.role.toLowerCase()} in ${site.location}`;

/** The link preview for the site: name, intro and my photo, in the Neural Field colours. */
export default async function OgImage() {
  const { photo, fonts } = await ogAssets();
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          padding: 64,
          background: "radial-gradient(circle at 80% 45%, rgba(110,150,20,0.42), transparent 48%), #050505",
          color: "#f2f2f0",
          fontFamily: "Inter",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", flex: 1 }}>
          <div style={{ display: "flex", fontSize: 20, letterSpacing: 4, color: "#a6a6a2" }}>{site.location.toUpperCase()}</div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 150, fontWeight: 800, letterSpacing: -8, lineHeight: 0.9 }}>{site.first}</div>
            <div style={{ fontSize: 44, fontWeight: 800, letterSpacing: -1.5, marginTop: 14, color: "#d4ff3a" }}>{site.role}</div>
            <div style={{ fontSize: 28, marginTop: 26, maxWidth: 620, lineHeight: 1.3, color: "#d0d0cc" }}>{hero.intro}</div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 22, letterSpacing: 4 }}>
            <div style={{ width: 14, height: 14, borderRadius: 7, background: "#d4ff3a" }} />
            <span>{`NOW BUILDING: ${hero.building.toUpperCase()}`}</span>
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", paddingLeft: 40 }}>
          <img
            src={photo}
            width={380}
            height={380}
            alt=""
            style={{ borderRadius: 190, border: "6px solid #d4ff3a", objectFit: "cover" }}
          />
        </div>
      </div>
    ),
    { ...size, fonts },
  );
}
