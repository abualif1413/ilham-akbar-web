import { redirect } from "next/navigation";
import { stegaClean } from "next-sanity";
import CaseStudy from "@/components/page-modules/case-study";
import {
  caseStudiesCountQuery,
  caseStudiesQuery,
} from "@/utils/queries/case-study-query";
import { Suspense } from "react";
import { MAX_CASE_STUDY_ITEMS } from "@/utils/constants";
import { pageQuery } from "@/utils/queries/page-query";
import DynamicPage from "@/components/page-modules/dynamic-page";

type SearchParams = Promise<{ [key: string]: string | string[] | undefined }>;

export default async function CaseStudyPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  return (
    <Suspense fallback={<CaseStudy isLoading={true} />}>
      <CaseStudyContent searchParams={searchParams} />
    </Suspense>
  );
}

async function CaseStudyContent({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const resolvedParams = await searchParams;
  const currentPage = resolvedParams.page ?? 1;

  const { caseStudies, countCaseStudies, page } = await getCaseStudies(
    Number(currentPage),
  );

  if (!caseStudies || !page) {
    return redirect("/404");
  }

  return (
    <>
      <DynamicPage {...stegaClean(page)} />
      <CaseStudy
        caseStudies={stegaClean(caseStudies)}
        totalData={countCaseStudies}
        isLoading={false}
      />
    </>
  );
}

async function getCaseStudies(currentPage: number) {
  "use cache";

  const from = (currentPage - 1) * MAX_CASE_STUDY_ITEMS;
  const to = from + MAX_CASE_STUDY_ITEMS;
  const [caseStudies, countCaseStudies, page] = await Promise.all([
    caseStudiesQuery({ from, to }),
    caseStudiesCountQuery(),
    pageQuery("Case Study"),
  ]);

  return { caseStudies, countCaseStudies, page };
}
