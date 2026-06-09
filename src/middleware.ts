import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

export default createMiddleware(routing);

export const config = {
  // Exclude Next.js metadata routes that have no file extension
  // (opengraph-image, twitter-image) so the locale middleware doesn't
  // redirect them into a non-existent /[locale]/... path.
  matcher: [
    "/",
    "/(en|th)/:path*",
    "/((?!_next|_vercel|opengraph-image|twitter-image|.*\\..*).*)",
  ],
};
