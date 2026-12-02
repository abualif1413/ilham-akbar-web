import {
  SanityImageAssetReference,
  SanityImageCrop,
  SanityImageHotspot,
} from "@/sanity/lib/sanity.types";
import CaseStudyCard from "../case-study/case-study-card";
import Link from "next/link";
import { LucideChevronRight } from "lucide-react";

interface SelectedCaseStudiesProps {
  title?: string;
  caseStudies: Array<{
    _id: string;
    title: string | null;
    subTitle: string | null;
    fieldOfStudy:
      | "Collaboration"
      | "Design System"
      | "Frontend Engineering"
      | "Work Culture"
      | null;
    featuredImage: {
      asset?: SanityImageAssetReference;
      media?: unknown;
      hotspot?: SanityImageHotspot;
      crop?: SanityImageCrop;
      alt?: string;
      caption?: string;
      _type: "image";
    } | null;
    minuteRead: number | null;
  }> | null;
}

export default function SelectedCaseStudies({
  title,
  caseStudies,
}: SelectedCaseStudiesProps) {
  return (
    <section className="mx-auto w-full max-w-[1120px] px-margin pt-[112px]">
      {title && (
        <div className="mb-space-lg flex flex-col md:flex-row items-baseline justify-between gap-space-md">
          <h2 className="font-headline-lg text-headline-lg text-on-surface">
            {title}
          </h2>
          <Link
            className="whitespace-nowrap font-label-lg text-label-lg text-on-surface transition-colors hover:text-primary-container flex"
            href="/case-study"
          >
            View full case studies <LucideChevronRight />
          </Link>
        </div>
      )}
      {caseStudies && caseStudies.length > 0 && (
        <div className="grid grid-cols-1 gap-gutter md:grid-cols-3">
          {caseStudies.map((study) => (
            <CaseStudyCard
              key={study._id}
              _id={study._id}
              title={study.title ?? undefined}
              subTitle={study.subTitle ?? undefined}
              featuredImage={study.featuredImage ?? undefined}
              fieldOfStudy={study.fieldOfStudy ?? undefined}
              minuteRead={study.minuteRead ?? undefined}
            />
          ))}
        </div>
      )}
    </section>
  );
}
