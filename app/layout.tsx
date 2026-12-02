import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import IconFont from "@/components/shared/icon-font";
import { BASE_URL, OG_IMAGE } from "@/utils/constants";

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL ?? ""),
  title: {
    default: "Ilham Akbar | Senior Frontend & Full-Stack Engineer",
    template: "%s | Ilham Akbar",
  },
  description:
    "What does it take to cut a checkout API from 350ms to 120ms? Case studies on security, architecture, and APIs, each tied to real production work.",
  openGraph: {
    type: "website",
    siteName: "Ilham Akbar",
    locale: "en_US",
    images: OG_IMAGE,
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
  verification: { google: "81N-103Vd2V70aAJuieFTCxKY7CSOD5d1UMUXYj92Lo" },
};

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth" data-scroll-behavior="smooth">
      <body
        className={`${inter.variable} bg-surface font-body-md text-body-md text-on-surface`}
      >
        {children}
      </body>
    </html>
  );
}
