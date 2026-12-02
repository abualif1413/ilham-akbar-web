import { DETAIL_CASE_STUDY_QUERY_RESULT } from "@/sanity/lib/sanity.types";
import { format } from "date-fns";
import { LucideChevronLeft } from "lucide-react";
import Link from "next/link";

export default function PageHeading({
  title,
  subTitle,
  fieldOfStudy,
  minuteRead,
  dateOfPost,
  skills,
}: Pick<
  NonNullable<DETAIL_CASE_STUDY_QUERY_RESULT>,
  "title" | "subTitle" | "fieldOfStudy" | "minuteRead" | "dateOfPost" | "skills"
>) {
  return (
    <>
      <div className="w-full mx-auto px-margin py-space-xl max-w-[1120px]">
        <Link
          className="inline-flex items-center gap-space-xs font-label-lg text-label-lg text-on-surface-variant hover:text-primary-container transition-colors"
          data-path="work-index"
          href="/case-study"
        >
          <span aria-hidden="true">
            <LucideChevronLeft />
          </span>
          <span>Back to case studies</span>
        </Link>
      </div>
      <header className="w-full mx-auto px-margin pb-10 max-w-[1120px]">
        {fieldOfStudy && minuteRead && (
          <p className="font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">
            {fieldOfStudy} · {minuteRead} Min Read
          </p>
        )}
        {title && (
          <h1 className="font-headline-lg text-headline-lg text-on-surface mt-3">
            {title}
          </h1>
        )}
        {subTitle && (
          <p className="font-body-lg text-body-lg text-on-surface-variant mt-4">
            {subTitle}
          </p>
        )}
        {dateOfPost && skills && (
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mt-6 font-label-md text-label-md text-on-surface-variant">
            <span>{format(dateOfPost, "PPP")}</span>
            <span>–</span>
            <span>{skills?.join(" • ")}</span>
          </div>
        )}
      </header>
    </>
  );
}
