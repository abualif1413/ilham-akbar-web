"use client";

import classNames from "classnames";
import { LucideChevronLeft, LucideChevronRight } from "lucide-react";
import { PropsWithChildren, ReactNode, useRef, useState } from "react";

interface CarouselProps extends PropsWithChildren {
  headingElement: ReactNode;
}

export default function Carousel({ headingElement, children }: CarouselProps) {
  const carouselContainerRef = useRef<HTMLDivElement | null>(null);
  const [scrollPosition, setScrollPosition] = useState(0);

  if (!children) {
    return null;
  }

  return (
    <section
      aria-label="Key Impact Metrics"
      className="flex flex-col gap-space-md"
    >
      <div
        className={classNames("flex items-center", {
          "justify-between": !!headingElement,
          "justify-end": !headingElement,
        })}
      >
        {headingElement}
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
        {children}
      </div>
    </section>
  );
}
