import type { Metadata } from "next";
import Link from "next/link";
import { PlatformLogo } from "@/components/layout/platform-logo";
import { StatusPage } from "@/components/layout/status-page";
import { buttonStyles } from "@/components/ui/button-styles";

export const metadata: Metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <StatusPage
      logo={<PlatformLogo />}
      title="There's nothing to unwrap here"
      text="This page doesn't exist, or it was taken down. Check the link you were sent."
      action={
        <Link href="/" className={buttonStyles()}>
          Go to the home page
        </Link>
      }
    />
  );
}
