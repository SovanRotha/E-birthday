import type { Metadata, Viewport } from "next";
import { MotionProvider } from "@/components/layout/motion-provider";
import { env } from "@/lib/env";
import { greatVibes, inter, playfair } from "@/lib/fonts";
import { getPlatform } from "@/services/platform-service";
import "@/styles/globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const platform = await getPlatform();
  const name = platform.platform_name;
  const title = platform.seo_title ?? `${name}: birthday websites worth opening`;
  const description =
    platform.seo_description ??
    "Make a personal birthday website for someone you love, and send it as a link.";

  return {
    metadataBase: new URL(env.siteUrl),
    applicationName: name,
    title: { default: title, template: `%s | ${name}` },
    description,
    icons: { icon: platform.favicon ?? "/icon.svg" },
    robots: { index: platform.seo_indexable, follow: platform.seo_indexable },
    openGraph: {
      siteName: name,
      title: platform.share_title ?? title,
      description: platform.share_description ?? description,
      images: [platform.share_image ?? { url: "/share-card", width: 1200, height: 630, alt: name }],
    },
    twitter: { card: "summary_large_image" },
  };
}

export const viewport: Viewport = { themeColor: "#0d0d12", colorScheme: "dark" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable} ${greatVibes.variable} antialiased`}>
      <body>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
