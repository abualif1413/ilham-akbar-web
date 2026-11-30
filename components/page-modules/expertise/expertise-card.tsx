import ReactMarkdown from "react-markdown";
import rehypeRaw from "rehype-raw";
import remarkGfm from "remark-gfm";
import { EXPERTISE_QUERY_RESULT } from "@/sanity/lib/sanity.types";
import { MDComponentPlugin } from "@/components/shared/plugins";
import { format } from "date-fns";
import Link from "next/link";

export default function ExpertiseCard({
  baseField,
  expertiseDetail,
  expertiseDescription,
  experiences,
  skills,
  relatedCaseStudy,
}: Pick<
  EXPERTISE_QUERY_RESULT[number],
  | "baseField"
  | "expertiseDetail"
  | "expertiseDescription"
  | "experiences"
  | "skills"
  | "relatedCaseStudy"
>) {
  return (
    <section
      className="scroll-mt-24 rounded-lg bg-surface-container-lowest border border-outline-variant/40 p-space-md md:p-space-lg flex flex-col gap-space-lg transition-colors hover:border-outline-variant"
      id="domain-01"
    >
      <div className="flex flex-col md:flex-row md:items-start justify-between gap-space-md border-b border-outline-variant/30 pb-space-md">
        <div className="flex flex-col gap-space-xs">
          {baseField && (
            <span className="font-label-sm text-label-sm uppercase tracking-widest text-primary-container font-semibold">
              {baseField}
            </span>
          )}
          {expertiseDetail && (
            <h2 className="font-headline-md text-headline-md text-on-surface font-semibold tracking-tight">
              {expertiseDetail}
            </h2>
          )}
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg">
        <div className="lg:col-span-7 flex flex-col gap-space-md">
          <div className="flex flex-col gap-space-sm">
            <h3 className="font-title-md text-title-md text-on-surface font-semibold uppercase tracking-wider text-xs">
              Expertise Description
            </h3>
            <ReactMarkdown
              rehypePlugins={[rehypeRaw]}
              remarkPlugins={[remarkGfm]}
              components={MDComponentPlugin}
            >
              {expertiseDescription}
            </ReactMarkdown>
          </div>
          {experiences && experiences.length > 0 && (
            <div className="flex flex-col gap-space-sm pt-space-xs">
              <span className="font-label-sm text-label-sm uppercase tracking-wider text-secondary font-medium">
                Experience / Production Roles
              </span>
              <div className="flex flex-col gap-space-xs">
                {experiences.map((exp) => (
                  <Link
                    key={exp._id}
                    href={`/experience/${exp._id}`}
                    data-path="experience"
                    className="group flex items-center justify-between p-space-sm bg-surface-container-low border border-outline-variant/20 hover:border-primary-container hover:bg-surface-container transition-all cursor-pointer rounded-lg"
                  >
                    <div className="flex flex-col">
                      <span className="font-title-md text-title-md text-on-surface font-medium group-hover:text-primary-container transition-colors flex items-center gap-1.5">
                        {exp.role}
                      </span>
                      {exp.company && (
                        <span className="font-label-sm text-label-sm text-secondary">
                          {exp.company}
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-space-xs">
                      {exp.from && exp.until && (
                        <span className="font-label-sm text-label-sm text-on-surface-variant bg-surface px-space-xs py-0.5 rounded border border-outline-variant/20">
                          {format(exp.from, "MMM yyyy")}-
                          {format(exp.until, "MMM yyyy")}
                        </span>
                      )}
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
        <div className="lg:col-span-5 flex flex-col justify-between gap-space-md">
          <div className="flex flex-col gap-space-sm">
            {skills && skills.length > 0 && (
              <>
                <span className="font-label-sm text-label-sm uppercase tracking-wider text-secondary font-medium">
                  Core Skills and Tooling
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-space-sm py-1 rounded bg-surface-container font-label-md text-label-md text-on-surface"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </>
            )}
          </div>
          {relatedCaseStudy && (
            <Link
              href={`/case-study/${relatedCaseStudy._id}`}
              className="bg-surface-container p-space-md rounded-lg border border-outline-variant/30 flex flex-col gap-space-sm group hover:border-primary-container transition-all"
            >
              <div className="flex items-center justify-between">
                <span className="font-label-sm text-label-sm text-primary-container uppercase font-semibold">
                  Featured Production Study
                </span>
              </div>
              <h4 className="font-title-lg text-title-lg text-on-surface font-semibold group-hover:text-primary-container transition-colors">
                {relatedCaseStudy.title}
              </h4>
              <p className="font-body-md text-body-md text-secondary line-clamp-2">
                {relatedCaseStudy.subTitle}
              </p>
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
