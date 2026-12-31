"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useState } from "react";
import { Modal } from "@/components/ui/modal";
import { RemoteImage } from "@/components/ui/remote-image";
import type { Photo } from "@/types/website";

interface PhotoViewerProps {
  photos: Photo[];
  index: number;
  onChange: (index: number) => void;
  onClose: () => void;
}

const slide = {
  enter: (direction: number) => ({ x: direction * 80, opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (direction: number) => ({ x: direction * -80, opacity: 0 }),
};

const control =
  "grid size-12 place-items-center rounded-full bg-black/50 text-white outline-white hover:bg-black/80";

export function PhotoViewer({ photos, index, onChange, onClose }: PhotoViewerProps) {
  const [direction, setDirection] = useState(0);
  const photo = photos[index];
  const many = photos.length > 1;

  function move(step: 1 | -1) {
    if (!many) return;
    setDirection(step);
    onChange((index + step + photos.length) % photos.length);
  }

  return (
    <Modal
      onClose={onClose}
      aria-label="Photo viewer"
      onKeyDown={(event) => {
        if (event.key === "ArrowRight") move(1);
        if (event.key === "ArrowLeft") move(-1);
      }}
      className="m-0 h-dvh max-h-none w-screen max-w-none overflow-hidden bg-black/95 text-white"
    >
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between p-3">
          <p aria-live="polite" className="px-3 text-sm tabular-nums">
            {index + 1} of {photos.length}
          </p>
          <button type="button" onClick={onClose} aria-label="Close" className={control}>
            <X aria-hidden className="size-5" />
          </button>
        </div>

        <div className="relative min-h-0 flex-1">
          <AnimatePresence initial={false} custom={direction} mode="popLayout">
            <motion.div
              key={photo.id}
              custom={direction}
              variants={slide}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.25, ease: "easeOut" }}
              drag={many ? "x" : false}
              dragSnapToOrigin
              dragElastic={0.6}
              dragConstraints={{ left: 0, right: 0 }}
              onDragEnd={(_, { offset, velocity }) => {
                if (offset.x < -70 || velocity.x < -500) move(1);
                else if (offset.x > 70 || velocity.x > 500) move(-1);
              }}
              className="absolute inset-0 touch-pan-y"
            >
              <RemoteImage
                src={photo.url}
                alt={photo.caption ?? `Photo ${index + 1}`}
                fill
                sizes="100vw"
                draggable={false}
                className="object-contain select-none"
              />
            </motion.div>
          </AnimatePresence>
          {many && (
            <>
              <button
                type="button"
                onClick={() => move(-1)}
                aria-label="Previous photo"
                className={`${control} absolute top-1/2 left-3 -translate-y-1/2`}
              >
                <ChevronLeft aria-hidden className="size-6" />
              </button>
              <button
                type="button"
                onClick={() => move(1)}
                aria-label="Next photo"
                className={`${control} absolute top-1/2 right-3 -translate-y-1/2`}
              >
                <ChevronRight aria-hidden className="size-6" />
              </button>
            </>
          )}
        </div>

        <p className="mx-auto min-h-16 max-w-2xl px-6 py-4 text-center">{photo.caption}</p>
      </div>
    </Modal>
  );
}
