import { CASE_STUDIES_QUERY_RESULT } from "@/sanity/lib/sanity.types";
import PageHeading from "../dynamic-page/page-heading";
import CaseStudyCard from "./case-study-card";
import CategoryPill from "./category-pill";
import Pagination from "./pagination";
import { Suspense } from "react";
import CaseStudyCardSkeleton from "./case-study-card-sekelton";
import PaginationSkeleton from "./pagination-sekelton";

interface CaseStudyProps {
  caseStudies?: CASE_STUDIES_QUERY_RESULT;
  totalData?: number;
  isLoading: boolean;
}

export default function CaseStudy({
  caseStudies,
  totalData,
  isLoading,
}: CaseStudyProps) {
  return (
    <>
      <PageHeading
        heading="Case Studies"
        subHeading="Deep technical breakdowns of production systems, scaling
                challenges, micro-frontend migrations, and performance
                engineering built for mission-critical web applications."
      />
      <div className="flex flex-col w-full">
        <div className="max-w-[1120px] mx-auto px-margin w-full flex flex-col gap-space-xl">
          <section className="flex flex-col gap-space-lg w-full">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-space-xs pb-space-xs border-b border-outline-variant/40">
              <div className="flex items-baseline gap-space-sm">
                <h3 className="font-headline-sm text-headline-sm text-on-surface font-semibold tracking-tight">
                  All Case Studies
                </h3>
                <span className="font-label-sm text-label-sm text-on-surface-variant font-medium">
                  (Archive)
                </span>
              </div>
              {isLoading ? (
                <span className="font-label-md text-label-md text-on-surface-variant">
                  <span className="inline-flex items-center gap-2">
                    <span className="w-32 h-4 rounded bg-surface-container-high animate-pulse inline-block" />
                  </span>
                </span>
              ) : (
                <span className="font-label-md text-label-md text-on-surface-variant">
                  Showing 1–6 of {totalData} case studies
                </span>
              )}
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-space-lg w-full">
              {isLoading
                ? [...Array(6).keys()].map((count) => (
                    <CaseStudyCardSkeleton key={count} />
                  ))
                : caseStudies?.map((caseStudy) => (
                    <CaseStudyCard {...caseStudy} key={caseStudy._id} />
                  ))}
            </div>
            <Suspense>
              {isLoading ? (
                <PaginationSkeleton />
              ) : (
                <Pagination totalData={totalData ?? 0} />
              )}
            </Suspense>
          </section>
        </div>
      </div>
    </>
  );
}
