import { DETAIL_EXPERIENCE_QUERY_RESULT } from "@/sanity/lib/sanity.types";
import ShippedWork from "./shipped-work";
import AccordionResumePoint from "./accordion-resume-point";
import ListView from "@/components/shared/list-view";

export default function Resume({
  brief,
  detailBulletPoints,
  skills,
  shippedWork,
}: Pick<
  NonNullable<DETAIL_EXPERIENCE_QUERY_RESULT>,
  "brief" | "detailBulletPoints" | "skills" | "shippedWork"
>) {
  return (
    <section className="flex flex-col gap-space-xl max-w-[820px]">
      {brief && (
        <div className="flex flex-col gap-space-md">
          <h2 className="font-headline-sm text-headline-sm text-on-surface">
            Summary
          </h2>
          <div className="flex flex-col gap-space-md font-body-lg text-body-lg text-on-surface">
            {brief}
          </div>
        </div>
      )}

      {detailBulletPoints && detailBulletPoints.length > 0 && (
        <div className="flex flex-col gap-space-md">
          <h2 className="font-headline-sm text-headline-sm text-on-surface">
            Key Engineering Achievements
          </h2>
          <ListView
            items={detailBulletPoints}
            keyField="_key"
            gap="nogap"
            hasSeparator={false}
            renderElement={(point) => (
              <AccordionResumePoint
                key={point._key}
                sectionName={point.sectionName}
                points={point.points}
              />
            )}
          />
        </div>
      )}

      <ShippedWork shippedWork={shippedWork} />

      {skills && skills.length > 0 && (
        <div className="flex flex-col gap-space-md">
          <h2 className="font-headline-sm text-headline-sm text-on-surface">
            Core Technologies / Skills / Methodolgies / Approaches Used
          </h2>
          <div className="flex flex-wrap gap-space-sm">
            {skills?.map((skill) => (
              <span
                key={skill}
                className="bg-surface-container-low border border-outline-variant rounded-lg px-3 py-1.5 font-label-md text-label-md text-on-surface-variant"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
