export function localePath(locale: string, path: string) {
  if (!path.startsWith("/") || path.startsWith("//")) return path;
  if (/^\/(en|th)(\/|$)/.test(path)) return path;
  return `/${locale}${path}`;
}
