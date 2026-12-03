import classNames from "classnames";
import Link from "next/link";
import HeroVideo from "./hero-video";

export interface HeroProps {
  _id: string;
  _type: "heroContent";
  siteWideTitle: string | null;
  heroText: string | null;
  heroDescription: string | null;
  heroCTA: Array<{
    _key: string;
    heroCtaLabel: string | null;
    heroCtaUrl: string | null;
    heroCtaType: "primary" | "secondary" | null;
  }> | null;
  videoHook: {
    videoUrl: string | null;
    videoCaption: string | null;
  } | null;
}

export default function Hero({
  siteWideTitle,
  heroText,
  heroDescription,
  heroCTA,
  videoHook,
}: HeroProps) {
  return (
    <section className="w-full max-w-[1120px] mx-auto px-margin pt-space-xl pb-[112px]">
      <div className="flex flex-col gap-space-lg lg:gap-space-xl justify-between gap-8">
        <div className="w-full flex flex-col gap-space-md max-w-3xl">
          <p className="font-label-md text-label-md uppercase tracking-[0.08em] text-on-surface-variant">
            {siteWideTitle}
          </p>
          <h1 className="font-display-lg text-display-lg text-on-surface">
            {heroText}
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant max-w-[58ch]">
            {heroDescription}
          </p>
          <div className="flex flex-wrap items-center gap-space-lg pt-space-sm">
            {heroCTA?.map((cta) => (
              <Link
                className={classNames({
                  "w-full md:w-auto text-center rounded-lg bg-on-surface px-space-lg py-3 font-label-md text-label-md text-surface transition-colors hover:bg-primary-container":
                    cta.heroCtaType === "primary",
                  "w-full md:w-auto text-center px-space-lg py-3 rounded-lg border border-outline-variant font-label-md text-label-md text-on-surface hover:border-on-surface hover:text-primary-container hover:bg-surface-container-low transition-colors gap-space-xs":
                    cta.heroCtaType === "secondary",
                })}
                href={cta.heroCtaUrl ?? ""}
                key={cta.heroCtaUrl}
              >
                {cta.heroCtaLabel}
              </Link>
            ))}
          </div>
        </div>
        <HeroVideo videoHook={videoHook} />
      </div>
    </section>
  );
}
