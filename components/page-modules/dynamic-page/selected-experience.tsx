import ListView from "@/components/shared/list-view";
import { format } from "date-fns";
import { LucideChevronRight } from "lucide-react";
import Link from "next/link";

interface SelectedExperienceProps {
  title: string | null;
  experiences: Array<{
    _id: string;
    title: string | null;
    from: string | null;
    until: string | null;
    company: string | null;
    role: string | null;
    brief: string | null;
    bulletPoints: Array<string> | null;
    skills: Array<string> | null;
  }> | null;
}

export default function SelectedExperience({
  title,
  experiences,
}: SelectedExperienceProps) {
  if (!experiences) {
    return null;
  }

  return (
    <section
      className="mx-auto w-full max-w-[1120px] px-margin pt-[112px]"
      id="selected-experience"
    >
      <div className="mb-space-lg flex flex-col md:flex-row items-baseline justify-between gap-space-md">
        <h2 className="font-headline-lg text-headline-lg text-on-surface">
          {title}
        </h2>
        <Link
          className="whitespace-nowrap font-label-lg text-label-lg text-on-surface transition-colors hover:text-primary-container flex"
          href="/experience"
        >
          View full history <LucideChevronRight />
        </Link>
      </div>
      <ListView
        items={experiences}
        gap="lg"
        keyField="_id"
        renderElement={(experience) => (
          <article className="flex flex-col gap-space-sm" key={experience._id}>
            <div className="flex flex-col justify-between gap-space-xs sm:flex-row sm:items-baseline">
              <div className="flex flex-col gap-0.5">
                <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold">
                  {experience.role}
                </h3>
                <span className="font-label-lg text-label-lg text-on-surface-variant font-medium">
                  {experience.company}
                </span>
              </div>
              {experience.from && experience.until && (
                <span className="font-label-md text-label-md text-on-surface-variant">
                  {`${format(experience.from, "MMM yyyy")} - ${format(experience.until, "MMM yyyy")}`}
                </span>
              )}
            </div>
            <p className="max-w-[78ch] font-body-md text-body-md text-on-surface-variant">
              <span className="line-clamp-3">{experience.brief}</span>
              <Link
                className="font-medium text-primary-container hover:underline flex items-center gap-2"
                href={`/experience/${experience._id}`}
              >
                Read more <LucideChevronRight />
              </Link>
            </p>
            <div className="flex flex-wrap items-center gap-space-sm pt-space-xs">
              {experience.skills?.slice(0, 4).map((skill) => (
                <span
                  key={skill}
                  className="rounded-lg border border-outline-variant bg-surface-container-low px-2.5 py-0.5 font-label-md text-label-md text-on-surface-variant"
                >
                  {skill}
                </span>
              ))}
            </div>
          </article>
        )}
      />
    </section>
  );
}
