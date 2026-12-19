import type { Metadata, Viewport } from "next";
import { Archivo, Newsreader } from "next/font/google";
import { base, site } from "@/content/site";
import "./globals.css";

const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-archivo", display: "swap" });
const newsreader = Newsreader({ subsets: ["latin"], style: ["normal", "italic"], weight: ["400"], variable: "--font-newsreader", display: "swap" });

const title = `${site.name}, ${site.title} | Google Ads and Meta Ads Specialist`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: `%s | ${site.name}` },
  description: site.description,
  alternates: { canonical: "/" },
  // A preview copy must not compete with the real domain in search
  robots: base ? { index: false, follow: false } : undefined,
  authors: [{ name: site.name }],
  openGraph: {
    type: "website", url: "/", siteName: `${site.name}, ${site.title}`, title: "I Don’t Just Run Ads. I Engineer Growth.", description: site.description, locale: "en_GB",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "I don’t just run ads. I engineer growth. Hamza Yaqoob, The PPC Engineer." }],
  },
  twitter: { card: "summary_large_image", title: "I Don’t Just Run Ads. I Engineer Growth.", description: site.description, images: ["/og.jpg"] },
};
export const viewport: Viewport = { themeColor: "#0a1124", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB" className={`${archivo.variable} ${newsreader.variable}`}>
      <body>{children}</body>
    </html>
  );
}
