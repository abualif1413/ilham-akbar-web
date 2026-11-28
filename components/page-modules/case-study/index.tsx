import { CASE_STUDIES_QUERY_RESULT } from "@/sanity/lib/sanity.types";
import PageHeading from "../dynamic-page/page-heading";
import CaseStudyCard from "./case-study-card";
import Pagination from "./pagination";
import { Suspense } from "react";
import CaseStudyCardSkeleton from "./case-study-card-sekelton";
import PaginationSkeleton from "./pagination-sekelton";
import ContainerTitle from "./container-title";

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
            <ContainerTitle totalData={totalData} isLoading={isLoading} />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-space-lg w-full">
              {isLoading
                ? [...Array(6).keys()].map((count) => (
                    <CaseStudyCardSkeleton key={count} />
                  ))
                : caseStudies?.map((caseStudy, index) => (
                    <CaseStudyCard
                      {...caseStudy}
                      key={caseStudy._id}
                      priority={index === 0}
                    />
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
