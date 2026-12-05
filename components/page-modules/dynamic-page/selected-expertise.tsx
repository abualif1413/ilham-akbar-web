import Carousel from "@/components/shared/carousel";
import { LucideChevronRight, LucideMinus } from "lucide-react";
import Link from "next/link";
import ExpertiseCard from "../expertise/expertise-card";

interface SelectedExpertiseProps {
  _id: string;
  _type: "selectedExpertise";
  title: string | null;
  expertises: Array<{
    _id: string;
    baseField: string | null;
    experiences: Array<{
      _id: string;
      title: string | null;
      from: string | null;
      until: string | null;
      role: string | null;
      company: string | null;
    }> | null;
    relatedCaseStudy: {
      _id: string;
      title: string | null;
      subTitle: string | null;
    } | null;
    expertiseDescription: string | null;
    expertiseDetail: string | null;
    skills: Array<string> | null;
  }> | null;
}

export default function SelectedExpertise({
  title,
  expertises,
}: SelectedExpertiseProps) {
  if (!expertises || expertises.length === 0) {
    return null;
  }

  return (
    <section
      className="mx-auto w-full max-w-[1120px] px-margin pt-[112px]"
      id="selected-expertise"
    >
      <div className="mb-space-lg flex flex-col md:flex-row items-baseline justify-between gap-space-md">
        <h2 className="font-headline-lg text-headline-lg text-on-surface">
          {title}
        </h2>
        <Link
          className="whitespace-nowrap font-label-lg text-label-lg text-on-surface transition-colors hover:text-primary-container flex"
          href="/expertise"
        >
          View full expertise <LucideChevronRight />
        </Link>
      </div>
      <Carousel headingElement={null}>
        {expertises?.map((expertise) => (
          <ExpertiseCard
            showDetail={false}
            key={expertise._id}
            baseField={expertise.baseField ?? ""}
            expertiseDetail={expertise.expertiseDetail ?? ""}
            expertiseDescription={expertise.expertiseDescription ?? ""}
            experiences={expertise.experiences}
            skills={expertise.skills ?? []}
            relatedCaseStudy={expertise.relatedCaseStudy}
          />
        ))}
      </Carousel>
    </section>
  );
}
