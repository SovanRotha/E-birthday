"use client";

import { useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import type { Gift, PageContent } from "@/types/website";
import { useCelebrate } from "../confetti";
import { defaultText } from "../defaults";
import { Section } from "../section";
import { GiftBox } from "./gift-box";
import { GiftDialog } from "./gift-dialog";

interface GiftsSectionProps {
  title: string | null;
  content: PageContent["gifts"];
}

export function GiftsSection({ title, content }: GiftsSectionProps) {
  const celebrate = useCelebrate();
  const reducedMotion = useReducedMotion();
  const [openedIds, setOpenedIds] = useState<number[]>([]);
  const [showing, setShowing] = useState<Gift | null>(null);
  const timer = useRef(0);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  function open(gift: Gift, origin: { x: number; y: number }) {
    window.clearTimeout(timer.current);
    if (openedIds.includes(gift.id)) return setShowing(gift);

    setOpenedIds((ids) => [...ids, gift.id]);
    celebrate(origin);
    // Let the lid fly off before the contents cover the box.
    timer.current = window.setTimeout(() => setShowing(gift), reducedMotion ? 0 : 750);
  }

  return (
    <Section title={title ?? defaultText.sectionTitles.gifts}>
      <ul className="flex flex-wrap justify-center gap-x-6 gap-y-12">
        {content.gifts.map((gift, index) => (
          <li key={gift.id} className="w-[calc(50%-0.75rem)] max-w-60 sm:w-52">
            <GiftBox
              title={gift.title}
              alternate={index % 2 === 1}
              opened={openedIds.includes(gift.id)}
              onOpen={(origin) => open(gift, origin)}
            />
          </li>
        ))}
      </ul>
      {showing && <GiftDialog gift={showing} onClose={() => setShowing(null)} />}
    </Section>
  );
}
