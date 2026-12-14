import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const ogSize = { width: 1200, height: 630 };

export async function renderOgCard({
  eyebrow,
  title,
  subtitle,
  footer,
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
  footer: string;
}) {
  const photo = await readFile(join(process.cwd(), "public/harsh_profile.jpg"));
  const photoSrc = `data:image/jpeg;base64,${photo.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          background: "linear-gradient(135deg, #0c0c0d 0%, #111a33 55%, #1e1b4b 100%)",
          color: "#f8fafc",
          padding: "56px 64px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", flex: 1, paddingRight: 48 }}>
          <div
            style={{
              display: "flex",
              alignSelf: "flex-start",
              fontSize: 24,
              fontWeight: 700,
              color: "#fb923c",
              border: "2px solid #c2410c",
              borderRadius: 999,
              padding: "8px 22px",
            }}
          >
            {eyebrow}
          </div>
          <div style={{ display: "flex", fontSize: 62, fontWeight: 800, lineHeight: 1.08, marginTop: 28 }}>{title}</div>
          <div style={{ display: "flex", fontSize: 30, color: "#d4d4d4", lineHeight: 1.35, marginTop: 22 }}>{subtitle}</div>
          <div style={{ display: "flex", fontSize: 24, color: "#fb923c", marginTop: 36, fontWeight: 700 }}>{footer}</div>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={photoSrc}
          width={340}
          height={446}
          alt=""
          style={{ borderRadius: 28, objectFit: "cover", border: "4px solid #262626" }}
        />
      </div>
    ),
    ogSize,
  );
}
