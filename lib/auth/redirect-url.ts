const APP_ORIGIN = "http://shoppfd.local";
const DEFAULT_REDIRECT = "/";

export function getSafeRedirectPath(requested?: string): string {
  if (!requested) {
    return DEFAULT_REDIRECT;
  }

  try {
    const destination = new URL(requested, APP_ORIGIN);
    if (
      destination.origin === APP_ORIGIN &&
      requested.startsWith("/") &&
      !requested.startsWith("//")
    ) {
      return `${destination.pathname}${destination.search}${destination.hash}`;
    }
  } catch {
    return DEFAULT_REDIRECT;
  }

  return DEFAULT_REDIRECT;
}
