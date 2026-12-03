import ExperienceDetail from "@/components/page-modules/experience-detail";
import { OG_IMAGE } from "@/utils/constants";
import { detailExperienceQuery } from "@/utils/queries/detail-experience-query";
import { Metadata } from "next";
import { stegaClean } from "next-sanity";
import { redirect } from "next/navigation";

export const instant = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ experienceId: string }>;
}): Promise<Metadata> {
  "use cache";

  const { experienceId } = await params;

  const detailExperiencePage = await detailExperienceQuery(experienceId);

  let companyName = stegaClean(detailExperiencePage?.company);

  if (detailExperiencePage?.via) {
    companyName = `${companyName} via ${stegaClean(detailExperiencePage.via)}`;
  }

  return {
    title: `Work Experience at ${companyName}`,
    description: `Senior frontend and full-stack roles, former full-stack engineer at ${companyName}, each paired with a case study showing the decisions, trade-offs, and results behind the work.`,
    alternates: {
      canonical: `/experience/${experienceId}`,
    },
    openGraph: {
      type: "website",
      siteName: "Ilham Akbar",
      locale: "en_US",
      url: `/experience/${experienceId}`,
      title: `Work Experience at ${companyName}`,
      description: `Senior frontend and full-stack roles, former full-stack engineer at ${companyName}, each paired with a case study showing the decisions, trade-offs, and results behind the work.`,
      images: OG_IMAGE,
    },
  };
}

export default async function ExperienceDetailPage({
  params,
}: {
  params: Promise<{ experienceId: string }>;
}) {
  "use cache";

  const { experienceId } = await params;

  const detailExperiencePage = await detailExperienceQuery(experienceId);

  if (!detailExperiencePage) {
    return redirect("/404");
  }

  return <ExperienceDetail {...stegaClean(detailExperiencePage)} />;
}
