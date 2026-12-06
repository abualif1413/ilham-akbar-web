import { DETAIL_CASE_STUDY_QUERY_RESULT } from "@/sanity/lib/sanity.types";
import { LucideArrowRight } from "lucide-react";
import Link from "next/link";

export default function RelatedCaseStudy({
  relatedCaseStudy,
  caption = "Up Next",
}: Pick<NonNullable<DETAIL_CASE_STUDY_QUERY_RESULT>, "relatedCaseStudy"> & {
  caption?: string;
}) {
  if (!relatedCaseStudy) {
    return null;
  }

  return (
    <section className="content-visibility-auto w-full max-w-[1120px] mx-auto pb-20">
      <div className="h-px w-full bg-surface-container-highest mb-8"></div>
      <Link
        className="group block bg-surface-container-low hover:bg-surface-container transition-colors rounded-xl p-8 shadow-sm"
        href={`/case-study/${relatedCaseStudy._id}`}
      >
        <div className="flex items-center justify-between gap-4">
          <div className="flex flex-col gap-2">
            <span className="font-label-md text-label-md text-primary uppercase tracking-wider">
              {caption}
            </span>
            <h3 className="font-headline-sm text-headline-sm text-on-surface group-hover:text-primary transition-colors">
              {relatedCaseStudy.title}
            </h3>
            <p className="font-body-md text-body-md text-on-surface-variant">
              {relatedCaseStudy.subTitle}
            </p>
          </div>
          <span className="text-on-surface-variant group-hover:text-primary group-hover:translate-x-1 transition-all text-[24px]">
            <LucideArrowRight />
          </span>
        </div>
      </Link>
    </section>
  );
}
