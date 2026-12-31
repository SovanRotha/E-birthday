import type { Metadata } from "next";
import { PlatformProvider } from "@/components/layout/platform-provider";
import { ToastProvider } from "@/components/ui/toast";
import { getPlatform } from "@/services/platform-service";

export const metadata: Metadata = { robots: { index: false } };

/** The editor uses the whole window, so it does without the dashboard's header and margins. */
export default async function EditorLayout({ children }: LayoutProps<"/">) {
  return (
    <PlatformProvider platform={await getPlatform()}>
      <ToastProvider>{children}</ToastProvider>
    </PlatformProvider>
  );
}
