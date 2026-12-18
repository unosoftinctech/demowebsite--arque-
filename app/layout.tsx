import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ASSETS } from "@/lib/data";

const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : process.env.VERCEL_URL
  ? `https://${process.env.VERCEL_URL}`
  : "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Kovra — AI Design Studio",
  description:
    "It’s not just a studio. It’s a design intelligence lab. We specialize in delivering digital products — intelligently optimized through AI.",
  icons: {
    icon: [
      { url: ASSETS.faviconLight, media: "(prefers-color-scheme: light)" },
      { url: ASSETS.faviconDark, media: "(prefers-color-scheme: dark)" },
    ],
  },
  openGraph: {
    title: "Kovra — AI Design Studio",
    description:
      "It’s not just a studio. It’s a design intelligence lab.",
    images: [ASSETS.ogImage],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        <Navbar />
        <main className="flex-1 flex flex-col">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
