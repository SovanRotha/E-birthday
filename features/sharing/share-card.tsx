import "server-only";

import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import sharp from "sharp";
import { cloudinaryLoader, isCloudinary } from "@/lib/cloudinary-loader";

/** The size that Facebook, Telegram, WhatsApp and the others show in full. */
export const cardSize = { width: 1200, height: 630 };
const PHOTO = 430;

/** The files are in the project, so drawing a card never tells another company whose birthday it is. */
const font = (file: string) => readFile(join(process.cwd(), "assets/fonts", `${file}.woff`));
const fonts = Promise.all([
  font("great-vibes-latin-400-normal"),
  font("playfair-display-latin-600-normal"),
  font("playfair-display-latin-ext-600-normal"),
  font("playfair-display-vietnamese-600-normal"),
]).then(([script, latin, extended, vietnamese]) => [
  { name: "Script", data: script, weight: 400 as const },
  { name: "Heading", data: latin, weight: 600 as const },
  { name: "Heading Extended", data: extended, weight: 600 as const },
  { name: "Heading Vietnamese", data: vietnamese, weight: 600 as const },
]);

/** Exactly the letters in those files. The image generator would look online for any others. */
const drawable = /^[ -~\u00a0-\u00b4\u00b6-\u017f\u01a0\u01a1\u01af\u01b0\u0218-\u021b\u1ea0-\u1ef9‘’“”]+$/;

/** The text in a form the card can show, or null when it uses another script or emoji. */
export function drawableText(text: string): string | null {
  const composed = text.normalize("NFC").trim();
  return drawable.test(composed) ? composed : null;
}

interface ShareCard {
  /** A short line in handwriting. */
  intro: string;
  heading: string;
  photo?: string | null;
  colors: { background: string; text: string; accent: string };
}

/** The picture shown next to a shared link. */
export async function shareCard({ intro, heading, photo, colors }: ShareCard): Promise<ImageResponse> {
  const picture = photo ? await loadPhoto(photo) : null;

  return new ImageResponse(
    <div
      style={{
        display: "flex",
        width: "100%",
        height: "100%",
        padding: 32,
        background: colors.background,
        color: colors.text,
      }}
    >
      <div
        style={{
          display: "flex",
          flex: 1,
          alignItems: "center",
          justifyContent: "center",
          gap: 64,
          padding: "0 56px",
          border: `3px solid ${colors.accent}`,
          borderRadius: 28,
        }}
      >
        {picture && (
          // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text -- drawn into the picture
          <img
            src={picture}
            width={PHOTO}
            height={PHOTO}
            style={{ borderRadius: PHOTO, border: `6px solid ${colors.accent}` }}
          />
        )}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: picture ? "flex-start" : "center",
            textAlign: picture ? "left" : "center",
            maxWidth: picture ? 520 : 960,
          }}
        >
          <div style={{ fontFamily: "Script", fontSize: 68, color: colors.accent }}>
            {/* The handwriting has very narrow spaces. */}
            {intro.replaceAll(" ", "\u00a0\u00a0")}
          </div>
          <div
            style={{
              fontFamily: "Heading, Heading Extended, Heading Vietnamese",
              fontSize: headingSize(heading, picture ? 520 : 960),
              lineHeight: 1.1,
              marginTop: 14,
              wordBreak: "break-word",
              lineClamp: 3,
            }}
          >
            {heading}
          </div>
        </div>
      </div>
    </div>,
    { ...cardSize, fonts: await fonts },
  );
}

/** The longest word fits on one line; long texts get more lines. */
function headingSize(text: string, width: number): number {
  const longest = Math.max(...text.split(/\s+/).map((word) => word.length));
  return Math.round(Math.max(40, Math.min(120, width / (longest * 0.62), 270 / Math.sqrt(text.length / 4))));
}

/** The generator reads few formats, so every photo becomes a small JPEG first. Null when it can't be loaded. */
async function loadPhoto(url: string): Promise<string | null> {
  try {
    const source = isCloudinary(url) ? cloudinaryLoader({ src: url, width: PHOTO * 2 }) : url;
    const response = await fetch(source, { signal: AbortSignal.timeout(5000) });
    if (!response.ok) return null;
    const jpeg = await sharp(await response.arrayBuffer())
      .rotate()
      .resize(PHOTO, PHOTO, { fit: "cover" })
      .jpeg({ quality: 88 })
      .toBuffer();
    return `data:image/jpeg;base64,${jpeg.toString("base64")}`;
  } catch {
    return null;
  }
}
