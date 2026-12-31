"use client";

import { Download } from "lucide-react";
import { useMemo } from "react";
import { encode } from "uqr";
import { shareButton } from "./styles";

/** Printed codes get creased and stained, so a quarter of it may be lost. The border is part of the standard. */
const options = { ecc: "Q", border: 4 } as const;

/** A code that phones open with their camera, to print on a card or a gift. Always dark on white. */
export function QrCode({ url, fileName }: { url: string; fileName: string }) {
  const { data, size } = useMemo(() => encode(url, options), [url]);
  const path = data.flatMap((row, y) => row.map((dark, x) => (dark ? `M${x} ${y}h1v1h-1z` : ""))).join("");

  function download() {
    // Whole pixels per square keep the edges sharp in print.
    const scale = Math.ceil(1200 / size);
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = size * scale;
    const context = canvas.getContext("2d");
    if (!context) return;
    context.fillStyle = "#ffffff";
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.fillStyle = "#000000";
    context.scale(scale, scale);
    context.fill(new Path2D(path));

    const link = document.createElement("a");
    link.href = canvas.toDataURL("image/png");
    link.download = `${fileName}.png`;
    link.click();
  }

  return (
    <div className="space-y-3">
      <svg
        viewBox={`0 0 ${size} ${size}`}
        role="img"
        aria-label="QR code that opens this website"
        shapeRendering="crispEdges"
        className="mx-auto w-48 rounded-xl"
      >
        <rect width={size} height={size} fill="#ffffff" />
        <path d={path} fill="#000000" />
      </svg>
      <button type="button" onClick={download} className={`${shareButton} w-full`}>
        <Download aria-hidden className="size-5" />
        Download QR code
      </button>
    </div>
  );
}
