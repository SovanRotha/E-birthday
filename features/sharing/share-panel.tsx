"use client";

import { Check, Copy, Share } from "lucide-react";
import dynamic from "next/dynamic";
import { useState } from "react";
import { useHydrated } from "@/hooks/use-hydrated";
import { pageUrl } from "@/lib/page-url";
import { type Service, ServiceMark } from "./service-mark";
import { shareButton } from "./styles";

const QrCode = dynamic(() => import("./qr-code").then((module) => module.QrCode), {
  loading: () => <div className="mx-auto aspect-square w-48 animate-pulse rounded-xl bg-current/10" />,
});

const services: ReadonlyArray<{ id: Service; name: string; link: (url: string, text: string) => string }> = [
  {
    id: "telegram",
    name: "Telegram",
    link: (url, text) =>
      `https://t.me/share/url?url=${encodeURIComponent(url)}&text=${encodeURIComponent(text)}`,
  },
  {
    id: "whatsapp",
    name: "WhatsApp",
    link: (url, text) => `https://wa.me/?text=${encodeURIComponent(`${text} ${url}`)}`,
  },
  {
    id: "facebook",
    name: "Facebook",
    link: (url) => `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
  },
];

/** Every way to pass on a published birthday website. */
export function SharePanel({ slug, name }: { slug: string; name: string }) {
  const url = pageUrl(slug);
  const text = `A birthday surprise for ${name}`;
  const canShare = useHydrated() && "share" in navigator;

  return (
    <div className="space-y-5">
      <CopyLink url={url} />
      <ul className="grid grid-cols-2 gap-3">
        {services.map(({ id, name: service, link }) => (
          <li key={id}>
            <a
              href={link(url, text)}
              target="_blank"
              rel="noopener noreferrer"
              className={`${shareButton} w-full`}
            >
              <ServiceMark service={id} className="size-5 shrink-0" />
              {service}
            </a>
          </li>
        ))}
        {canShare && (
          <li>
            <button
              type="button"
              // Rejected when the visitor changes their mind, which is not a problem.
              onClick={() => navigator.share({ title: text, url }).catch(() => {})}
              className={`${shareButton} w-full`}
            >
              <Share aria-hidden className="size-5 shrink-0" />
              More
            </button>
          </li>
        )}
      </ul>
      <QrCode url={url} fileName={`birthday-${slug}`} />
    </div>
  );
}

function CopyLink({ url }: { url: string }) {
  const [state, setState] = useState<"ready" | "copied" | "blocked">("ready");

  async function copy() {
    try {
      await navigator.clipboard.writeText(url);
      setState("copied");
      window.setTimeout(() => setState("ready"), 2500);
    } catch {
      setState("blocked");
    }
  }

  return (
    <div className="space-y-3">
      <p className="text-sm wrap-anywhere select-all">{url}</p>
      <button type="button" onClick={copy} className={`${shareButton} w-full`}>
        {state === "copied" ? (
          <Check aria-hidden className="size-5" />
        ) : (
          <Copy aria-hidden className="size-5" />
        )}
        {state === "copied" ? "Copied" : "Copy link"}
      </button>
      <p role="status" className="text-sm empty:hidden">
        {state === "blocked" && "Copying is blocked here. Select the link above and copy it by hand."}
      </p>
    </div>
  );
}
