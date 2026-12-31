import type { CSSProperties } from "react";
import type { LetterStyle, SectionContent } from "@/types/website";
import { cn } from "@/lib/cn";
import { defaultText } from "../defaults";
import { RichText } from "./rich-text";

interface PaperLook {
  className: string;
  style?: CSSProperties;
  /** Color of the opening line and signature. */
  accent: string;
}

export const paperLooks: Record<LetterStyle, PaperLook> = {
  classic: {
    className: "rounded-sm bg-[#fbf5e6] text-[#3b2a24] shadow-[inset_0_0_60px_rgb(150_105_50/0.18)]",
    accent: "#8d3b4f",
  },
  airmail: {
    className: "rounded-sm border-[14px] bg-[#fffdf8] text-[#24304a]",
    style: {
      borderImage:
        "repeating-linear-gradient(-45deg, #c8323f 0 14px, #fffdf8 14px 24px, #2d5b9e 24px 38px, #fffdf8 38px 48px) 14",
    },
    accent: "#2d5b9e",
  },
  modern: {
    className: "rounded-theme border border-t-border bg-t-surface text-t-text",
    accent: "var(--t-primary)",
  },
};

export function LetterPaper({ letter, name }: { letter: SectionContent["letter"]; name: string }) {
  const look = paperLooks[letter.style];

  return (
    <article className={cn("px-6 py-10 text-left sm:px-14 sm:py-16", look.className)} style={look.style}>
      <p className="font-t-script text-3xl leading-tight sm:text-4xl" style={{ color: look.accent }}>
        {letter.greeting ?? defaultText.letterGreeting(name)}
      </p>
      <div className="mt-7 space-y-5 text-lg leading-relaxed wrap-anywhere">
        <RichText text={letter.body ?? ""} />
      </div>
      {letter.signature && (
        <p
          className="mt-10 text-right font-t-script text-3xl leading-tight sm:text-4xl"
          style={{ color: look.accent }}
        >
          {letter.signature}
        </p>
      )}
    </article>
  );
}
