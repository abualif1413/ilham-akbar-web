import { pageQuery } from "@/utils/queries/page-query";
import DynamicPage from "../../../components/page-modules/dynamic-page";
import { redirect } from "next/navigation";
import { stegaClean } from "next-sanity";

import type { Metadata } from "next";
import { OG_IMAGE } from "@/utils/constants";
import ExpertisePageModule from "@/components/page-modules/expertise";
import { expertiseQuery } from "@/utils/queries/expertise-query";

export async function generateMetadata(): Promise<Metadata> {
  "use cache";

  return {
    title: "Field of Expertise",
    description: `Senior frontend and full-stack roles, each paired with a case study showing the decisions, trade-offs, and results behind the work.`,
    alternates: {
      canonical: "/experience",
    },
    openGraph: {
      type: "website",
      siteName: "Ilham Akbar",
      locale: "en_US",
      url: "/experience",
      title: "Work Experience | Ilham Akbar",
      description: `Senior frontend and full-stack roles, each paired with a case study showing the decisions, trade-offs, and results behind the work.`,
      images: OG_IMAGE,
    },
  };
}

export default async function Expertise() {
  "use cache";

  const [expertise, page] = await Promise.all([
    expertiseQuery(),
    pageQuery("Expertise"),
  ]);

  if (!page) {
    return redirect("/404");
  }

  return (
    <>
      <DynamicPage {...stegaClean(page)} />
      <ExpertisePageModule expertise={expertise} />
    </>
  );
}
