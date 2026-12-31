"use client";

import dynamic from "next/dynamic";
import type { ReactNode } from "react";
import type { PageSection } from "@/types/website";

/** Each section is its own download, so visitors only fetch the ones on this page. */
const load = {
  countdown: () => import("./countdown-section").then((module) => module.CountdownSection),
  cake: () => import("./cake/cake-section").then((module) => module.CakeSection),
  gallery: () => import("./gallery/gallery-section").then((module) => module.GallerySection),
  videos: () => import("./videos/videos-section").then((module) => module.VideosSection),
  timeline: () => import("./timeline-section").then((module) => module.TimelineSection),
  letter: () => import("./letter/letter-section").then((module) => module.LetterSection),
  gifts: () => import("./gifts/gifts-section").then((module) => module.GiftsSection),
  balloons: () => import("./balloons-section").then((module) => module.BalloonsSection),
  wishes: () => import("./wishes/wishes-section").then((module) => module.WishesSection),
};

const CountdownSection = dynamic(load.countdown);
const CakeSection = dynamic(load.cake);
const GallerySection = dynamic(load.gallery);
const VideosSection = dynamic(load.videos);
const TimelineSection = dynamic(load.timeline);
const LetterSection = dynamic(load.letter);
const GiftsSection = dynamic(load.gifts);
const BalloonsSection = dynamic(load.balloons);
const WishesSection = dynamic(load.wishes);

/** A failed download is tried again when the section is shown. */
export function preloadSections(sections: PageSection[]): void {
  sections.forEach(({ type }) => void load[type]().catch(() => {}));
}

export function PageSections({ sections }: { sections: PageSection[] }) {
  return sections.map((section) => (
    <div key={section.type} data-item={section.type}>
      <SectionSwitch section={section} />
    </div>
  ));
}

function SectionSwitch({ section }: { section: PageSection }): ReactNode {
  switch (section.type) {
    case "countdown":
      return <CountdownSection title={section.title} />;
    case "cake":
      // Another number of candles is a fresh cake.
      return <CakeSection key={section.content.candles} title={section.title} content={section.content} />;
    case "gallery":
      return <GallerySection title={section.title} content={section.content} />;
    case "videos":
      return <VideosSection title={section.title} content={section.content} />;
    case "timeline":
      return <TimelineSection title={section.title} content={section.content} />;
    case "letter":
      return <LetterSection title={section.title} content={section.content} />;
    case "gifts":
      return <GiftsSection title={section.title} content={section.content} />;
    case "balloons":
      return <BalloonsSection title={section.title} content={section.content} />;
    case "wishes":
      return <WishesSection title={section.title} content={section.content} />;
  }
}
