import { pageQuery } from "@/utils/queries/page-query";
import DynamicPage from "../../../components/page-modules/dynamic-page";
import { notFound } from "next/navigation";
import { stegaClean } from "next-sanity";

import type { Metadata } from "next";
import { OG_IMAGE } from "@/utils/constants";

export async function generateMetadata(): Promise<Metadata> {
  "use cache";

  const experiencePage = await pageQuery("Experience");
  const companies = experiencePage?.components?.filter(
    (component) => component._type === "detailExperience",
  );

  let companyList = "";
  if (companies && companies.length !== 0) {
    companyList =
      companies[0].experiences
        ?.map((experience) => experience.company)
        .join(",") ?? "";
  }

  return {
    title: "Work Experience",
    description: `Senior frontend and full-stack roles, former full-stack engineer at ${companyList}, each paired with a case study showing the decisions, trade-offs, and results behind the work.`,
    alternates: {
      canonical: "/experience",
    },
    openGraph: {
      type: "website",
      siteName: "Ilham Akbar",
      locale: "en_US",
      url: "/experience",
      title: "Work Experience | Ilham Akbar",
      description: `Senior frontend and full-stack roles, former full-stack engineer at ${companyList}, each paired with a case study showing the decisions, trade-offs, and results behind the work.`,
      images: OG_IMAGE,
    },
  };
}

export default async function Experience() {
  "use cache";

  const experiencePage = await pageQuery("Experience");

  if (!experiencePage) {
    return notFound();
  }

  return <DynamicPage {...stegaClean(experiencePage)} />;
}
