import CaseStudyDetail from "@/components/page-modules/case-study-detail";
import { detailCaseStudyQuery } from "@/utils/queries/detail-case-study-query";
import { stegaClean } from "next-sanity";
import { redirect } from "next/navigation";

export const instant = false;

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
