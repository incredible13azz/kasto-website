import type { Metadata } from "next";
import { metadataFromHero } from "@/lib/page-metadata";

// The contact page is a client component (form state), so its metadata lives
// in this server layout segment.
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return metadataFromHero(locale, "contact");
}

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
