import { EXPERTISE_QUERY_RESULT } from "@/sanity/lib/sanity.types";
import PageHeading from "../dynamic-page/page-heading";
import ExpertiseCard from "./expertise-card";

export default function ExpertisePageModule({
  expertise,
}: {
  expertise: EXPERTISE_QUERY_RESULT;
}) {
  return (
    <div className="flex flex-col w-full">
      <div className="max-w-[1120px] w-full mx-auto px-margin pb-space-xl flex flex-col gap-space-xl">
        <div className="flex flex-col gap-space-xl">
          {expertise.map((exp, index) => (
            <>
              <ExpertiseCard
                baseField={exp.baseField}
                expertiseDetail={exp.expertiseDetail}
                expertiseDescription={exp.expertiseDescription}
                experiences={exp.experiences}
                skills={exp.skills}
                relatedCaseStudy={exp.relatedCaseStudy}
              />
              {index < expertise.length - 1 && (
                <div
                  className="border-b border-outline-variant"
                  key={exp._id}
                />
              )}
            </>
          ))}
        </div>
      </div>
    </div>
  );
}
