interface ResumeProps {
  brief?: string;
  bulletPoints?: Array<string>;
  skills?: Array<string>;
}

export default function Resume({ brief, bulletPoints, skills }: ResumeProps) {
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

      {bulletPoints && bulletPoints.length > 0 && (
        <div className="flex flex-col gap-space-md">
          <h2 className="font-headline-sm text-headline-sm text-on-surface">
            Key Engineering Achievements
          </h2>
          <ul className="flex flex-col gap-space-md font-body-lg text-body-lg text-on-surface list-disc pl-5 marker:text-primary-container">
            {bulletPoints?.map((bullet) => (
              <li key={bullet}>{bullet}</li>
            ))}
          </ul>
        </div>
      )}

      {skills && skills.length > 0 && (
        <div className="flex flex-col gap-space-md">
          <h2 className="font-headline-sm text-headline-sm text-on-surface">
            Core Technologies Used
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
