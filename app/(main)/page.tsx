import { pageQuery } from "@/utils/queries/page-query";
import HomePage from "../../components/page-modules/dynamic-page";
import { notFound } from "next/navigation";
import { stegaClean } from "next-sanity";
import { Metadata } from "next";
import { OG_IMAGE } from "@/utils/constants";

export const metadata: Metadata = {
  title: {
    absolute: "Ilham Akbar | Senior Frontend & Full-Stack Engineer",
  },
  description:
    "What does it take to cut a checkout API from 350ms to 120ms? Case studies on security, architecture, and APIs, each tied to real production work.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    siteName: "Ilham Akbar",
    locale: "en_US",
    url: "/",
    title:
      "Ilham Akbar | Senior Frontend & Full-Stack Engineer, Built to Scale",
    description:
      "What does it take to cut a checkout API from 350ms to 120ms? Case studies on security, architecture, and APIs, each tied to real production work.",
    images: OG_IMAGE,
  },
};

export default async function Home() {
  "use cache";

  const homePage = await pageQuery("Home");

  if (!homePage) {
    return notFound();
  }

  return <HomePage {...stegaClean(homePage)} />;
}
