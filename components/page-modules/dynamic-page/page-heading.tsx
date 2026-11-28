interface PageHeadingProps {
  _id?: string;
  _type?: "pageHeading";
  heading: string | null;
  subHeading: string | null;
}

export default function PageHeading({ heading, subHeading }: PageHeadingProps) {
  return (
    <section className="w-full max-w-[1120px] mx-auto px-margin py-space-xl">
      <div className="flex flex-col gap-space-md max-w-[760px]">
        <h1 className="font-headline-lg text-headline-lg text-on-surface">
          {heading}
        </h1>
        <p className="font-body-lg text-body-lg text-on-surface-variant">
          {subHeading}
        </p>
      </div>
    </section>
  );
}
