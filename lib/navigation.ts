/**
 * Changes page with a full load instead of client-side navigation.
 *
 * Use it whenever the signed-in account changes: Next.js keeps rendered pages in
 * browser memory, and those must not carry over from one account to another.
 */
export function loadPage(path: `/${string}`): void {
  window.location.assign(path);
}
