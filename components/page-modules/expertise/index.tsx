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
          {expertise.map((exp) => (
            <ExpertiseCard
              key={exp._id}
              baseField={exp.baseField}
              expertiseDetail={exp.expertiseDetail}
              expertiseDescription={exp.expertiseDescription}
              experiences={exp.experiences}
              skills={exp.skills}
              relatedCaseStudy={exp.relatedCaseStudy}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
