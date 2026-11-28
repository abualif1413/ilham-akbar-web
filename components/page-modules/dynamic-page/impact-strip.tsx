interface ImpactStripProps {
  title: string | null;
  impactList: Array<{
    _key: string;
    impactValue: string | null;
    impactDescription: string | null;
  }> | null;
}

export default function ImpactStrip({ impactList }: ImpactStripProps) {
  return (
    <section className="w-full border-y border-outline-variant bg-surface-container-low/50">
      <div className="mx-auto max-w-[1120px] px-margin py-space-xl">
        <div className="grid grid-cols-1 gap-space-lg md:grid-cols-3">
          {impactList?.map((impact) => (
            <div className="flex flex-col gap-space-xs" key={impact._key}>
              <span className="font-headline-lg text-headline-lg text-on-surface">
                {impact.impactValue}
              </span>
              <span className="font-body-md text-body-md text-on-surface-variant">
                {impact.impactDescription}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
