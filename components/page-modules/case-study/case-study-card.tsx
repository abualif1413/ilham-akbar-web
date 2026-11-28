import { urlFor } from "@/sanity/lib/image";
import { CASE_STUDIES_QUERY_RESULT } from "@/sanity/lib/sanity.types";
import Link from "next/link";

export default function CaseStudyCard({
  fieldOfStudy,
  minuteRead,
  title,
  subTitle,
  featuredImage,
  _id,
}: Pick<
  CASE_STUDIES_QUERY_RESULT[number],
  "fieldOfStudy" | "minuteRead" | "title" | "subTitle" | "featuredImage" | "_id"
>) {
  const coverImage =
    featuredImage && featuredImage.asset ? urlFor(featuredImage.asset) : null;

  return (
    <article className="group flex flex-col justify-between bg-surface-container-lowest rounded-xl border border-outline-variant/30 overflow-hidden shadow-sm hover:shadow-md transition-all">
      <div className="flex flex-col">
        <div className="w-full aspect-[16/10] overflow-hidden bg-surface-container-high relative">
          {featuredImage && featuredImage.asset && (
            <div
              className="w-full h-full bg-cover bg-center group-hover:scale-105 transition-all duration-300"
              data-alt="Micro-Frontend Platform Architecture Diagram"
              style={{
                backgroundImage: `url("${coverImage}")`,
              }}
            ></div>
          )}
        </div>
        <div className="p-space-md flex flex-col gap-space-sm">
          <div className="flex items-center justify-between font-label-sm text-label-sm">
            <span className="text-primary-container font-semibold tracking-wide">
              {fieldOfStudy}
            </span>
            <span className="flex items-center gap-1 text-on-surface-variant">
              <span className="material-symbols-outlined text-[14px]">
                schedule
              </span>{" "}
              {minuteRead} min
            </span>
          </div>
          <Link href={`/case-study/${_id}`}>
            <h4 className="font-title-lg text-title-lg text-on-surface font-semibold group-hover/title:text-primary-container transition-colors leading-snug">
              {title}
            </h4>
          </Link>
          <p className="font-body-md text-body-md text-on-surface-variant line-clamp-3 leading-relaxed">
            {subTitle}
          </p>
        </div>
      </div>
      <div className="px-space-md pb-space-md pt-0">
        <Link
          className="inline-flex items-center gap-1 font-label-md text-label-md text-primary-container font-semibold group-hover:gap-2 transition-all"
          href={`/case-study/${_id}`}
        >
          <span>Read Case Study</span>
          <span className="material-symbols-outlined text-[16px]">
            arrow_forward
          </span>
        </Link>
      </div>
    </article>
  );
}
