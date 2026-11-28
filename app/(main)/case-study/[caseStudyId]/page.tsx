import CaseStudyDetail from "@/components/page-modules/case-study-detail";
import { OG_IMAGE } from "@/utils/constants";
import { detailCaseStudyQuery } from "@/utils/queries/detail-case-study-query";
import { Metadata } from "next";
import { stegaClean } from "next-sanity";
import { redirect } from "next/navigation";

export const instant = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ caseStudyId: string }>;
}): Promise<Metadata> {
  "use cache";

  const { caseStudyId } = await params;

  const detailCaseStudyPage = await detailCaseStudyQuery(caseStudyId);

  if (!detailCaseStudyPage) {
    return {};
  }

  return {
    title: `${detailCaseStudyPage.title} | Article`,
    description: detailCaseStudyPage.subTitle,
    alternates: {
      canonical: `/case-study/${caseStudyId}`,
    },
    openGraph: {
      type: "website",
      siteName: "Ilham Akbar",
      locale: "en_US",
      url: `/case-study/${caseStudyId}`,
      title: `${detailCaseStudyPage.title} | Article`,
      description: detailCaseStudyPage.subTitle,
      images: OG_IMAGE,
    },
  };
}

export default async function CaseStudyDetailPage({
  params,
}: {
  params: Promise<{ caseStudyId: string }>;
}) {
  "use cache";

  const { caseStudyId } = await params;

  const detailCaseStudyPage = await detailCaseStudyQuery(caseStudyId);

  if (!detailCaseStudyPage) {
    return redirect("/404");
  }

  return <CaseStudyDetail {...stegaClean(detailCaseStudyPage)} />;
}
