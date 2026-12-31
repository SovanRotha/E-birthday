/** Turns a YouTube or Vimeo link into its player address. Null for anything else. */
export function videoEmbedUrl(url: string): string | null {
  const youtube = url.match(
    /^https:\/\/(?:(?:www\.|m\.)?youtube\.com\/(?:watch\?(?:[^#]*&)?v=|shorts\/|embed\/)|youtu\.be\/)([\w-]{11})/,
  );
  // The "nocookie" player does not track visitors who never press play.
  if (youtube) return `https://www.youtube-nocookie.com/embed/${youtube[1]}?rel=0`;

  const vimeo = url.match(/^https:\/\/(?:www\.)?vimeo\.com\/(\d+)/);
  return vimeo ? `https://player.vimeo.com/video/${vimeo[1]}?dnt=1` : null;
}
