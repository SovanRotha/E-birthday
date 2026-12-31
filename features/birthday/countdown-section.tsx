"use client";

import { motion } from "framer-motion";
import { useRef } from "react";
import { useNow } from "@/hooks/use-now";
import { useCelebrate } from "./confetti";
import { defaultText } from "./defaults";
import { usePage } from "./page-context";
import { Section } from "./section";

export function CountdownSection({ title }: { title: string | null }) {
  const { birthday, name } = usePage().page;
  const now = useNow();
  const remaining = now === null ? null : Math.ceil(Date.parse(birthday.starts_at) / 1000) - now;

  if (remaining !== null && remaining <= 0) return <SpecialDay name={name} />;

  const units = [
    ["Days", remaining === null ? null : Math.floor(remaining / 86400)],
    ["Hours", remaining === null ? null : Math.floor(remaining / 3600) % 24],
    ["Minutes", remaining === null ? null : Math.floor(remaining / 60) % 60],
    ["Seconds", remaining === null ? null : remaining % 60],
  ] as const;

  return (
    <Section title={title ?? defaultText.sectionTitles.countdown}>
      <div role="timer">
        <dl className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-5">
          {units.map(([label, value]) => (
            <div
              key={label}
              className="flex flex-col-reverse rounded-theme border border-t-border bg-linear-to-b from-t-surface to-t-surface/50 px-2 py-6 text-center shadow-panel sm:py-8"
            >
              <dt className="mt-2 text-sm text-t-muted">{label}</dt>
              <dd className="overflow-hidden font-t-heading text-[clamp(2.5rem,10vw,4.25rem)] leading-tight font-semibold text-t-primary tabular-nums">
                <motion.span
                  key={value}
                  initial={{ y: "-45%", opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                  className="block"
                >
                  {value === null ? "–" : String(value).padStart(2, "0")}
                </motion.span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  );
}

function SpecialDay({ name }: { name: string }) {
  const celebrate = useCelebrate();
  const celebrated = useRef(false);

  return (
    <motion.section
      onViewportEnter={() => {
        if (celebrated.current) return;
        celebrated.current = true;
        celebrate();
      }}
      viewport={{ amount: 0.5 }}
      className="px-5 py-24 text-center sm:py-32"
    >
      <motion.h2
        initial={{ scale: 0.7, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ type: "spring", stiffness: 120, damping: 11 }}
        className="font-t-heading text-[clamp(2.4rem,10vw,6rem)] leading-tight font-semibold text-t-primary"
      >
        It&apos;s Your Special Day!
      </motion.h2>
      <p className="mt-4 text-lg text-t-muted">The wait is over, {name}. Today belongs to you.</p>
    </motion.section>
  );
}
