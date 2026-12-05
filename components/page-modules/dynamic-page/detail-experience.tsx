import { Fragment } from "react";
import classNames from "classnames";
import { format } from "date-fns";
import { LucideChevronRight } from "lucide-react";
import Link from "next/link";

interface DetailExperienceProps {
  _id: string;
  _type: "selectedExperience";
  title: string | null;
  experiences: Array<{
    _id: string;
    title: string | null;
    from: string | null;
    until: string | null;
    company: string | null;
    via: string | null;
    role: string | null;
    brief: string | null;
    bulletPoints: Array<string> | null;
    skills: Array<string> | null;
    locationDescription: string | null;
  }> | null;
}

export default function DetailExperience({
  experiences,
}: DetailExperienceProps) {
  return (
    <section className="w-full max-w-[1120px] mx-auto px-margin pb-space-xl">
      <div className="flex flex-col gap-space-lg" id="experience-list">
        {experiences?.map((experience, index) => {
          const [locationType, locationName, timeZone] =
            experience.locationDescription?.split("|") ?? [];

          return (
            <>
              <article
                className={classNames(
                  "experience-item flex flex-col md:flex-row gap-space-md md:gap-gutter py-space-md",
                )}
                data-category="frontend fullstack"
                key={experience._id}
              >
                <div className="w-full md:w-1/4 flex flex-col gap-space-xs shrink-0">
                  {experience.from && experience.until && (
                    <span className="font-label-md text-label-md text-on-surface font-semibold">
                      {`${format(experience.from, "MMM yyyy")} - ${format(experience.until, "MMM yyyy")}`}
                    </span>
                  )}
                  <div className="flex flex-col gap-space-xs">
                    <span className="font-title-md text-title-md text-on-surface font-semibold">
                      {experience.company}
                    </span>
                    {experience.via && (
                      <span className="inline-flex items-center gap-space-xs text-label-sm font-label-sm text-on-surface-variant">
                        <span className="px-space-xs py-0.5 rounded bg-surface-container-low border border-outline-variant font-label-sm text-[11px] text-on-surface-variant font-medium">
                          via
                        </span>
                        {experience.via}
                      </span>
                    )}
                  </div>
                  <div className="flex flex-col gap-0.5 pt-space-xs text-label-sm font-label-sm">
                    {locationType && (
                      <span className="font-medium text-on-surface text-[13px]">
                        {locationType.trim()}
                      </span>
                    )}
                    {(locationName || timeZone) && (
                      <span className="inline-flex flex-wrap items-center gap-space-xs text-on-surface-variant text-[12px]">
                        {locationName && <span>{locationName.trim()}</span>}
                        {timeZone && <>({timeZone.trim()})</>}
                      </span>
                    )}
                  </div>
                </div>
                <div className="w-full md:w-3/4 flex flex-col gap-space-md min-w-0">
                  <h2 className="font-headline-sm text-headline-sm text-on-surface font-semibold">
                    {experience.role}
                  </h2>
                  <p className="font-body-md text-body-md text-on-surface-variant">
                    {experience.brief}
                  </p>
                  {experience.bulletPoints &&
                    experience.bulletPoints.length > 0 && (
                      <ul className="flex flex-col gap-space-sm font-body-md text-body-md text-on-surface-variant list-disc pl-5">
                        {experience.bulletPoints.map((bulletPoint) => (
                          <li key={bulletPoint}>{bulletPoint}</li>
                        ))}
                      </ul>
                    )}
                  {experience.skills && experience.skills.length > 0 && (
                    <div className="flex flex-wrap items-center gap-space-sm pt-space-xs">
                      {experience.skills.slice(0, 10).map((skill) => (
                        <Fragment key={skill}>
                          <span className="px-space-sm py-space-xs rounded-lg bg-surface-container-low border border-outline-variant font-label-md text-label-md text-on-surface-variant">
                            {skill}
                          </span>
                        </Fragment>
                      ))}
                    </div>
                  )}
                  <div className="pt-space-xs">
                    <Link
                      className="inline-flex items-center gap-space-xs font-label-lg text-label-lg text-primary-container hover:text-on-surface transition-colors"
                      data-path="work-detail"
                      href={`/experience/${experience._id}`}
                    >
                      <span>View role details and more achievements</span>
                      <span aria-hidden="true">
                        <LucideChevronRight />
                      </span>
                    </Link>
                  </div>
                </div>
              </article>
              {index < experiences.length - 1 && (
                <div className="border-b border-outline-variant" />
              )}
            </>
          );
        })}
      </div>
    </section>
  );
}
