/**
 * Centralized site configuration and canonical URL management.
 * Primary production domain: https://www.krishoratech.com
 */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.krishoratech.com"
).replace(/\/+$/, "");

/**
 * Returns a fully-qualified canonical URL for a given route path.
 *
 * @param path - Optional pathname, e.g. "/blog" or "blog/my-post"
 * @returns Fully qualified canonical URL without trailing slash
 */
export function getCanonicalUrl(path = ""): string {
  if (!path || path === "/") {
    return SITE_URL;
  }
  const cleanPath = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_URL}${cleanPath}`.replace(/\/+$/, "");
}
