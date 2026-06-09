import type { Metadata, Viewport } from "next";
import { getLocale } from "next-intl/server";
import { fontVariables } from "@/lib/fonts";
import InteractiveBackdrop from "@/components/ui/InteractiveBackdrop";
import MotionController from "@/components/ui/MotionController";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Kasto — The Hotel Operating System",
    template: "%s | Kasto",
  },
  description:
    "Software and strategy for hotels that want to win online. PMS, RMS, Rate Insight, Digital Marketing, and consulting for independent hotels across Thailand",
  metadataBase: new URL("https://kasto.co"),
  applicationName: "Kasto",
  authors: [{ name: "Kasto" }],
  creator: "Kasto",
  publisher: "Kasto",
  category: "technology",
  keywords: [
    "hotel PMS Thailand",
    "hotel revenue management",
    "hotel RMS",
    "OTA consulting",
    "hotel digital marketing",
    "hotel booking engine",
    "hotel channel manager",
    "Kasto",
  ],
  alternates: {
    canonical: "/",
    languages: {
      en: "/en",
      th: "/th",
    },
  },
  formatDetection: { telephone: false, address: false, email: false },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    title: "Kasto — The Hotel Operating System",
    description:
      "PMS, RMS, Rate Insight, Digital Marketing, and revenue consulting for independent hotels across Thailand",
    url: "https://kasto.co",
    siteName: "Kasto",
    type: "website",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Kasto — The Hotel Operating System" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kasto — The Hotel Operating System",
    description:
      "Software and strategy for hotels that want to win online",
    images: ["/opengraph-image"],
  },
};

export const viewport: Viewport = {
  themeColor: "#4F46E5",
  colorScheme: "light",
};

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const locale = await getLocale();

  return (
    <html lang={locale} className={fontVariables}>
      <body className="antialiased">
        <InteractiveBackdrop />
        <MotionController />
        {children}
      </body>
    </html>
  );
}
