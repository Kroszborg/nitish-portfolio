import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { site, siteUrl } from "@/content/site";
import "./globals.css";

const clash = localFont({
  src: "../assets/fonts/ClashDisplay-Variable.ttf",
  variable: "--font-clash",
  weight: "200 700",
  display: "swap",
});
const hanken = localFont({
  src: "../assets/fonts/HankenGrotesk-Variable.ttf",
  variable: "--font-hanken",
  weight: "100 900",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl()),
  title: site.title,
  description: site.description,
  authors: [{ name: site.name }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: site.name,
    title: site.title,
    description: site.description,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
  },
};

export const viewport: Viewport = {
  themeColor: "#070808",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${clash.variable} ${hanken.variable}`}>
      <body className="font-sans leading-relaxed antialiased">
        {children}
      </body>
    </html>
  );
}
