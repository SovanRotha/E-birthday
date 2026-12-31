"use client";

import { type ReactNode, createContext, use } from "react";
import { platformDefaults } from "@/lib/platform-defaults";
import type { Platform } from "@/types/platform";

const PlatformContext = createContext<Platform>(platformDefaults);

/** Gives browser components the platform settings, such as upload limits. */
export function PlatformProvider({ platform, children }: { platform: Platform; children: ReactNode }) {
  return <PlatformContext value={platform}>{children}</PlatformContext>;
}

export const usePlatform = (): Platform => use(PlatformContext);
