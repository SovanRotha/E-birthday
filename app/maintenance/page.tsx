import type { Metadata } from "next";
import Link from "next/link";
import { PlatformLogo } from "@/components/layout/platform-logo";
import { StatusPage } from "@/components/layout/status-page";
import { buttonStyles } from "@/components/ui/button-styles";
import { getPlatform } from "@/services/platform-service";

export const metadata: Metadata = { title: "Back soon", robots: { index: false } };

export default async function MaintenancePage() {
  const platform = await getPlatform();

  return (
    <StatusPage
      logo={<PlatformLogo />}
      title={platform.maintenance_mode ? "Back soon" : "We're open"}
      text={
        platform.maintenance_mode
          ? (platform.maintenance_message ?? "We are making some improvements and will be back soon.")
          : "The work is done and everything is running again."
      }
      action={
        <Link href="/" className={buttonStyles(platform.maintenance_mode ? "secondary" : "primary")}>
          Go to the home page
        </Link>
      }
    />
  );
}
