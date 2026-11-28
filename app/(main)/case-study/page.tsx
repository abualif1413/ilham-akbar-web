import { redirect } from "next/navigation";
import { stegaClean } from "next-sanity";
import CaseStudy from "@/components/page-modules/case-study";
import {
  caseStudiesCountQuery,
  caseStudiesQuery,
} from "@/utils/queries/case-study-query";
import { Suspense } from "react";
import { MAX_CASE_STUDY_ITEMS } from "@/utils/constants";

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

  const { caseStudies, countCaseStudies } = await getCaseStudies(
    Number(currentPage),
  );

  const numOfPages = Math.ceil(countCaseStudies / MAX_CASE_STUDY_ITEMS);

  if (!caseStudies) {
    return redirect("/404");
  }

  console.log("currpage", currentPage, countCaseStudies);

  return (
    <CaseStudy
      caseStudies={stegaClean(caseStudies)}
      totalData={countCaseStudies}
      isLoading={false}
    />
  );
}

async function getCaseStudies(currentPage: number) {
  "use cache";

  const from = (currentPage - 1) * MAX_CASE_STUDY_ITEMS;
  const to = from + MAX_CASE_STUDY_ITEMS;
  const [caseStudies, countCaseStudies] = await Promise.all([
    caseStudiesQuery({ from, to }),
    caseStudiesCountQuery(),
  ]);

  return { caseStudies, countCaseStudies };
}
