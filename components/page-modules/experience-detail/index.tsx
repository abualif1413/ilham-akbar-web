import { DETAIL_EXPERIENCE_QUERY_RESULT } from "@/sanity/lib/sanity.types";
import RoleHeader from "./role-header";
import ImpactMetric from "./impact-metric";
import Resume from "./resume";
import Link from "next/link";
import RelatedCaseStudy from "../case-study-detail/related-case-study";
import { LucideChevronLeft } from "lucide-react";

export default function ExperienceDetail({
  brief,
  company,
  bulletPoints,
  detailBulletPoints,
  from,
  role,
  locationDescription,
  skills,
  until,
  via,
  impactBoards,
  relatedCaseStudy,
  shippedWork,
}: NonNullable<DETAIL_EXPERIENCE_QUERY_RESULT>) {
  return (
    <div className="flex flex-col w-full">
      <div className="w-full mx-auto px-margin py-space-xl flex flex-col gap-space-xl max-w-[1120px]">
        <div>
          <Link
            className="inline-flex items-center gap-space-xs font-label-lg text-label-lg text-on-surface-variant hover:text-primary-container transition-colors"
            data-path="work-index"
            href="/experience"
          >
            <span aria-hidden="true">
              <LucideChevronLeft />
            </span>{" "}
            <span>Back to Experience</span>{" "}
          </Link>
        </div>
        <RoleHeader
          company={company}
          via={via}
          from={from}
          until={until}
          role={role}
          locationDescription={locationDescription}
        />
        <ImpactMetric impactBoards={impactBoards} />
        <Resume
          brief={brief}
          detailBulletPoints={detailBulletPoints}
          skills={skills}
          shippedWork={shippedWork}
        />
        <RelatedCaseStudy
          caption="Deep Dive Case Study"
          relatedCaseStudy={relatedCaseStudy}
        />
      </div>
    </div>
  );
}
