import classNames from "classnames";
import Link from "next/link";

interface HeroProps {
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
}

export default function Hero({
  siteWideTitle,
  heroText,
  heroDescription,
  heroCTA,
}: HeroProps) {
  return (
    <section className="mx-auto w-full max-w-[1120px] px-margin pb-[112px] pt-space-xl">
      <div className="flex flex-col items-start gap-space-xl lg:flex-row lg:items-center">
        <div className="flex w-full flex-col gap-space-md lg:w-[62%]">
          <p className="font-label-md text-label-md uppercase tracking-[0.08em] text-on-surface-variant">
            {siteWideTitle}
          </p>
          <h1 className="font-display-lg text-display-lg text-on-surface">
            {heroText}
          </h1>
          <p className="max-w-[58ch] font-body-lg text-body-lg text-on-surface-variant">
            {heroDescription}
          </p>
          <div className="flex flex-wrap items-center gap-space-sm md:gap-space-md pt-space-sm">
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

        <div className="flex w-full flex-col lg:w-[38%]">
          <button
            className="group relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-outline-variant bg-surface-container-low text-left shadow-sm focus:outline-none"
            id="video-intro-trigger"
            type="button"
            aria-label="Play video introduction"
          >
            <img
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
              alt="Editorial studio portrait of a senior software engineer in a warm, sunlit minimalist office"
              src="https://cdn.sanity.io/images/lcp0ljdj/production/c0c1c63342e6959d033ea07e9bab7834470f34fd-480x252.webp?w=2000&fit=max&auto=format&dpr=2"
            />
            <span className="absolute inset-0 flex items-center justify-center bg-on-surface/10 transition-colors group-hover:bg-on-surface/20">
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-surface/95 text-on-surface shadow-md transition-colors group-hover:bg-primary-container group-hover:text-on-primary">
                <span
                  className="material-symbols-outlined text-[28px]"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  play_arrow
                </span>
              </span>
            </span>
          </button>
          <p className="mt-space-sm font-label-md text-label-md text-on-surface-variant">
            2-min intro: Engineering approach &amp; background
          </p>
        </div>
      </div>
    </section>
  );
}
