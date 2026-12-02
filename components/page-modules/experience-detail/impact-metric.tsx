"use client";

import classNames from "classnames";
import { LucideChevronLeft, LucideChevronRight } from "lucide-react";
import { useRef, useState } from "react";

interface ImpactMetriProps {
  impactBoards?: Array<{
    metric?: string;
    headline?: string;
    hook?: string;
    category?: string;
    _key: string;
  }>;
}

export default function ImpactMetric({ impactBoards }: ImpactMetriProps) {
  const carouselContainerRef = useRef<HTMLDivElement | null>(null);
  const [scrollPosition, setScrollPosition] = useState(0);

  if (!impactBoards) {
    return null;
  }

  return (
    <section
      aria-label="Key Impact Metrics"
      className="flex flex-col gap-space-md"
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-space-sm">
          {" "}
          <span className="font-label-sm text-label-sm uppercase tracking-wider text-primary-container font-semibold">
            Key Impact Metrics
          </span>{" "}
          <span className="text-on-surface-variant font-label-sm text-label-sm">
            • Swipe or scroll
          </span>{" "}
        </div>
        <div className="flex items-center gap-space-md">
          <button
            type="button"
            aria-label="Previous metric"
            className={classNames(
              "w-12 h-8 rounded-lg border border-outline-variant bg-surface-container-low flex items-center justify-center text-on-surface transition-colors cursor-pointer",
              {
                "hover:border-primary-container hover:text-primary-container":
                  scrollPosition > 0,
                "opacity-30": scrollPosition === 0,
              },
            )}
            onClick={() => {
              if (carouselContainerRef && carouselContainerRef.current) {
                carouselContainerRef.current.scrollBy({
                  left: -340,
                  behavior: "smooth",
                });
              }
            }}
          >
            <span
              className="font-body-md text-body-md select-none"
              aria-hidden="true"
            >
              <LucideChevronLeft />
            </span>
          </button>
          <button
            type="button"
            aria-label="Next metric"
            className={classNames(
              "w-12 h-8 rounded-lg border border-outline-variant bg-surface-container-low flex items-center justify-center text-on-surface transition-colors cursor-pointer",
              {
                "hover:border-primary-container hover:text-primary-container":
                  carouselContainerRef.current &&
                  Math.ceil(scrollPosition) <
                    carouselContainerRef.current?.scrollWidth -
                      carouselContainerRef.current?.clientWidth,
                "opacity-30":
                  carouselContainerRef.current &&
                  Math.ceil(scrollPosition) >=
                    carouselContainerRef.current?.scrollWidth -
                      carouselContainerRef.current?.clientWidth,
              },
            )}
            onClick={() => {
              if (carouselContainerRef && carouselContainerRef.current) {
                carouselContainerRef.current.scrollBy({
                  left: 340,
                  behavior: "smooth",
                });
              }
            }}
          >
            <span
              className="font-body-md text-body-md select-none"
              aria-hidden="true"
            >
              <LucideChevronRight />
            </span>
          </button>
        </div>
      </div>
      <div
        ref={carouselContainerRef}
        className="flex gap-space-md overflow-x-auto snap-x snap-mandatory scrollbar-none pb-2"
        onScroll={(el) => {
          setScrollPosition(el.currentTarget.scrollLeft);
        }}
      >
        {impactBoards.map((impact) => (
          <div
            key={impact._key}
            className="snap-start shrink-0 w-auto sm:min-w-[320px] md:min-w-[340px] bg-surface-container-low border border-outline-variant rounded-xl p-space-lg flex flex-col justify-between gap-space-md"
          >
            <div className="flex items-baseline justify-between gap-space-sm">
              {" "}
              <span className="font-headline-lg text-headline-lg text-on-surface">
                {impact.metric}
              </span>{" "}
              <span className="font-label-sm text-label-sm text-primary-container uppercase tracking-wider font-semibold">
                {impact.category}
              </span>{" "}
            </div>
            <div className="flex flex-col gap-space-xs">
              <p className="font-title-md text-title-md text-on-surface">
                {impact.headline}
              </p>
              <p className="font-label-md text-label-md text-on-surface-variant">
                {impact.hook}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
