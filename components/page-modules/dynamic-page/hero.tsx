import MuxVideo from "@mux/mux-video-react";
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

        {videoHook && videoHook.videoUrl && (
          <div className="flex w-full flex-col lg:w-[38%]">
            <MuxVideo
              src={videoHook?.videoUrl}
              playsInline
              controls
              className="aspect-video w-full object-cover transition-transform duration-500 hover:scale-[1.02] rounded-lg"
            />

            <p className="mt-space-sm font-label-md text-label-md text-on-surface-variant">
              {videoHook?.videoCaption ?? ""}
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
