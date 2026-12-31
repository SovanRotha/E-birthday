import { drawableText, shareCard } from "@/features/sharing/share-card";
import { backgroundFill } from "@/features/themes/background-fill";
import { ApiError } from "@/lib/api/error";
import { getPublishedPage } from "@/services/birthday-page-service";

/** The picture beside a shared link. Pages that aren't published have none. */
export async function GET(_request: Request, { params }: RouteContext<"/birthday/[slug]/card">) {
  let page;
  try {
    page = await getPublishedPage((await params).slug);
  } catch (error) {
    if (!(error instanceof ApiError)) throw error;
    return new Response(null, { status: 503 });
  }
  if (!page) return new Response(null, { status: 404 });

  const { palette, background } = page.theme;
  const name = drawableText(page.name);
  const card = await shareCard({
    // A name in Khmer, for example, can't be drawn well. The link's title still shows it.
    ...(name
      ? { intro: "A surprise for", heading: name }
      : { intro: "A surprise for you", heading: "Happy Birthday" }),
    photo: page.profile_image,
    colors: { background: backgroundFill(background), text: palette.text, accent: palette.primary },
  });

  // Short, so an unpublished page's picture is gone soon too.
  card.headers.set("Cache-Control", "public, max-age=300");
  // Shown beside shared links, but never listed by itself in image search.
  card.headers.set("X-Robots-Tag", "noindex");
  return card;
}
