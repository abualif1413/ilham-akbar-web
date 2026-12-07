import { urlFor } from "@/sanity/lib/image";
import { CASE_STUDIES_QUERY_RESULT } from "@/sanity/lib/sanity.types";
import { LucideClock } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function CaseStudyCard({
  fieldOfStudy,
  minuteRead,
  title,
  subTitle,
  featuredImage,
  _id,
  priority = false,
}: Pick<
  CASE_STUDIES_QUERY_RESULT[number],
  "fieldOfStudy" | "minuteRead" | "title" | "subTitle" | "featuredImage" | "_id"
> & { priority?: boolean }) {
  return (
    <article className="content-visibility-auto group flex flex-col justify-between bg-surface-container-lowest rounded-xl border border-outline-variant/30 overflow-hidden shadow-sm hover:shadow-md transition-all active:scale-[0.985] active:bg-surface-container-low active:border-primary/40 duration-150 cursor-pointer">
      <Link href={`/case-study/${_id}`}>
        <div className="flex flex-col pb-space-md">
          <div className="w-full aspect-[16/10] overflow-hidden bg-surface-container-high relative">
            {featuredImage && featuredImage.asset && (
              <Image
                className="object-cover"
                alt={featuredImage.alt ?? ""}
                src={urlFor(featuredImage.asset)
                  .width(800)
                  .auto("format")
                  .url()}
                fetchPriority={priority ? "high" : "auto"}
                loading={priority ? "eager" : "lazy"}
                sizes="(max-width: 768px) 100vw, 33vw"
                fill
              />
            )}
          </div>
          <div className="p-space-md flex flex-col gap-space-sm">
            <div className="flex items-center justify-between font-label-sm text-label-sm">
              <span className="text-primary-container font-semibold tracking-wide">
                {fieldOfStudy}
              </span>
              <span className="flex items-center gap-1 text-on-surface-variant">
                <span className="text-[14px]">
                  <LucideClock />
                </span>
                {minuteRead} min
              </span>
            </div>

            <h4 className="font-title-lg text-title-lg text-on-surface font-semibold group-hover/title:text-primary-container transition-colors leading-snug">
              {title}
            </h4>
            <p className="font-body-md text-body-md text-on-surface-variant line-clamp-3 leading-relaxed">
              {subTitle}
            </p>
          </div>
        </div>
      </Link>
    </article>
  );
}
