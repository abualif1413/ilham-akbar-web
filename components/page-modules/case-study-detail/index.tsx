import { DETAIL_CASE_STUDY_QUERY_RESULT } from "@/sanity/lib/sanity.types";
import ContentBody from "./content-body";
import ContentOverview from "./content-overview";
import PageHeading from "./page-heading";
import CoverImage from "./cover-image";
import Link from "next/link";

export default function CaseStudyDetail({
  title,
  subTitle,
  fieldOfStudy,
  minuteRead,
  dateOfPost,
  skills,
  featuredImage,
  overview,
  mainContent,
}: NonNullable<DETAIL_CASE_STUDY_QUERY_RESULT>) {
  return (
    <div className="flex flex-col w-full">
      <PageHeading
        title={title}
        subTitle={subTitle}
        fieldOfStudy={fieldOfStudy}
        minuteRead={minuteRead}
        dateOfPost={dateOfPost}
        skills={skills}
      />
      <CoverImage featuredImage={featuredImage} />
      <ContentOverview overview={overview} />
      <ContentBody mainContent={mainContent} />
      <section className="w-full max-w-[1120px] mx-auto px-margin pb-20">
        <div className="h-px w-full bg-surface-container-highest mb-8"></div>
        <Link
          className="group block bg-surface-container-low hover:bg-surface-container transition-colors rounded-xl p-8 shadow-sm"
          data-path="work-detail"
          href="#"
        >
          <div className="flex items-center justify-between gap-4">
            <div className="flex flex-col gap-2">
              {" "}
              <span className="font-label-md text-label-md text-primary uppercase tracking-wider">
                Up Next
              </span>
              <h3 className="font-headline-sm text-headline-sm text-on-surface group-hover:text-primary transition-colors">
                Designing a Zero-Downtime Distributed Payment Ledger
              </h3>
              <p className="font-body-md text-body-md text-on-surface-variant">
                {" "}
                Idempotency keys, event sourcing, and sub-second reconciliation
                at scale.{" "}
              </p>
            </div>{" "}
            <span className="material-symbols-outlined text-on-surface-variant group-hover:text-primary group-hover:translate-x-1 transition-all text-[24px]">
              arrow_forward
            </span>{" "}
          </div>
        </Link>
      </section>
    </div>
  );
}
