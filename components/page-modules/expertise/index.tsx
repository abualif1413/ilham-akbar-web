import { EXPERTISE_QUERY_RESULT } from "@/sanity/lib/sanity.types";
import ExpertiseCard from "./expertise-card";
import ListView from "@/components/shared/list-view";

export default function ExpertisePageModule({
  expertise,
}: {
  expertise: EXPERTISE_QUERY_RESULT;
}) {
  return (
    <div className="flex flex-col w-full">
      <div className="max-w-[1120px] w-full mx-auto px-margin pb-space-xl flex flex-col gap-space-xl">
        <ListView
          items={expertise}
          keyField="_id"
          gap="xl"
          renderElement={(exp) => (
            <ExpertiseCard
              baseField={exp.baseField}
              expertiseDetail={exp.expertiseDetail}
              expertiseDescription={exp.expertiseDescription}
              experiences={exp.experiences}
              skills={exp.skills}
              relatedCaseStudy={exp.relatedCaseStudy}
            />
          )}
        />
      </div>
    </div>
  );
}
