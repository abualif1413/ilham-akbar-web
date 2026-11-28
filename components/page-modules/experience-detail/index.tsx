import { DETAIL_EXPERIENCE_QUERY_RESULT } from "@/sanity/lib/sanity.types";
import { format } from "date-fns";
import RoleHeader from "./role-header";
import ImpactMetric from "./impact-metric";
import Resume from "./resume";
import Link from "next/link";

export default function ExperienceDetail({
  brief,
  company,
  bulletPoints,
  from,
  role,
  locationDescription,
  skills,
  until,
  via,
  impactBoards,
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
            <span aria-hidden="true">←</span>{" "}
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

        <Resume brief={brief} bulletPoints={bulletPoints} skills={skills} />

        {/* <!-- 5. Related Case Studies Card --> */}
        <section aria-label="Related Case Study" className="pt-space-md">
          <Link
            className="group block bg-surface-container-low border border-outline-variant hover:border-primary-container rounded-xl p-space-lg transition-colors"
            data-path="case-study-detail"
            href="#"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-space-md">
              <div className="flex flex-col gap-space-xs">
                {" "}
                <span className="font-label-sm text-label-sm uppercase tracking-wider text-primary-container">
                  Deep-Dive Case Study
                </span>
                <h3 className="font-title-lg text-title-lg text-on-surface group-hover:underline">
                  Architecting the Hubbl Micro-Frontend PWA for 90+ Mobile CWV
                </h3>
                <p className="font-label-md text-label-md text-on-surface-variant">
                  {" "}
                  Explore the technical architecture, Module Federation
                  trade-offs, and performance benchmarks.{" "}
                </p>
              </div>{" "}
              <span className="font-label-lg text-label-lg text-on-surface group-hover:text-primary-container transition-colors shrink-0">
                Read the deep-dive case study from this role →
              </span>{" "}
            </div>
          </Link>
        </section>
      </div>
    </div>
  );
}
