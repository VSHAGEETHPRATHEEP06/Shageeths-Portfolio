import { ImageResponse } from "next/og";
import { ogAssets } from "@/lib/og";
import { projects, site } from "@/content/site";
import { widestEm } from "@/lib/fit";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = `A project by ${site.name}`;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

/** The link preview for one project: its number, title, category and summary. */
export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const i = projects.findIndex((p) => p.slug === slug);
  const p = projects[Math.max(i, 0)];
  const { photo, fonts } = await ogAssets();
  const titleSize = Math.min(130, Math.floor(1000 / (widestEm(p.title) * 1.15)));
  const summary = p.summary.length > 150 ? `${p.summary.slice(0, p.summary.lastIndexOf(" ", 147))}…` : p.summary;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 64,
          background: "radial-gradient(circle at 85% 20%, rgba(110,150,20,0.35), transparent 45%), #050505",
          color: "#f2f2f0",
          fontFamily: "Inter",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 22, letterSpacing: 4, color: "#a6a6a2" }}>
          <span>SELECTED WORK</span>
          <span style={{ color: "#d4ff3a" }}>{`(${String(i + 1).padStart(2, "0")})`}</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ fontSize: titleSize, fontWeight: 800, letterSpacing: -titleSize * 0.05, lineHeight: 0.95 }}>{p.title}</div>
          <div style={{ display: "flex", gap: 20, alignItems: "center", fontSize: 22, letterSpacing: 3 }}>
            <span style={{ border: "2px solid #3a3a38", borderRadius: 999, padding: "6px 18px" }}>{p.status.toUpperCase()}</span>
            <span style={{ color: "#a6a6a2" }}>{`${p.category.toUpperCase()} · ${p.year}`}</span>
          </div>
          <div style={{ fontSize: 28, lineHeight: 1.35, color: "#d0d0cc", maxWidth: 1000 }}>{summary}</div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 18, fontSize: 22 }}>
          <img src={photo} width={56} height={56} alt="" style={{ borderRadius: 28 }} />
          <span>{`${site.name} · ${site.role}`}</span>
          <span style={{ color: "#6f6f6b" }}>{site.url.replace("https://", "")}</span>
        </div>
      </div>
    ),
    { ...size, fonts },
  );
}
