import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import IconFont from "@/components/shared/icon-font";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ilham Akbar | Senior Full-Stack Engineer",
  description:
    "Senior full-stack engineer focused on frontend architecture, accessibility, and production AI systems.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth" data-scroll-behavior="smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          as="style"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@24,400,0,0&icon_names=arrow_back,arrow_forward,image,play_arrow,schedule&display=block"
        />
        <noscript>
          <link
            rel="stylesheet"
            href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@24,400,0,0&icon_names=arrow_back,arrow_forward,image,play_arrow,schedule&display=block"
          />
        </noscript>
      </head>
      <body
        className={`${inter.variable} bg-surface font-body-md text-body-md text-on-surface`}
      >
        <IconFont />
        {children}
      </body>
    </html>
  );
}
