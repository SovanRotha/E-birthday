import { drawableText, shareCard } from "@/features/sharing/share-card";
import { getPlatform } from "@/services/platform-service";

/** The platform's own sharing picture, until the settings have one. */
export async function GET() {
  const { platform_name } = await getPlatform();

  const card = await shareCard({
    intro: drawableText(platform_name) ?? "For someone you love",
    heading: "Birthday websites worth opening",
    colors: { background: "linear-gradient(165deg, #20202b, #0d0d12)", text: "#ffffff", accent: "#e9a6b7" },
  });
  card.headers.set("Cache-Control", "public, max-age=3600");
  return card;
}
