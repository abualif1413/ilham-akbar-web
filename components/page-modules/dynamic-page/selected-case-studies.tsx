import Link from "next/link";

export default function SelectedCaseStudies() {
  return (
    <section className="mx-auto w-full max-w-[1120px] px-margin pt-[112px]">
      <div className="mb-space-lg flex items-baseline justify-between gap-space-md">
        <h2 className="font-headline-lg text-headline-lg text-on-surface">
          Engineering Case Studies
        </h2>
      </div>
      <div className="grid grid-cols-1 gap-gutter md:grid-cols-2">
        <Link
          className="group flex flex-col overflow-hidden rounded-xl border border-outline-variant bg-surface-container-low transition-colors hover:border-primary-container"
          href="#"
        >
          <div className="aspect-video w-full overflow-hidden border-b border-outline-variant bg-surface-container-lowest">
            <img
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
              alt="Technical diagram illustrating a federated micro-frontend architecture"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCnZ_-r4N3WTZxbEAr7N8jM-ZEQutIC6mIXOTFw88u5OLA2w2IV_FQWU8x0C7GtLYOc7oNrXArzwNnBEcXifVSV-DJGx2XFKLC4Tk5MiFiSdCbjvPT3QB3RNvHnAwPADqstLFdw4PgakeObpiCmMxovJyg5x8v8T-6zvRlDcwHrL-IS4BO2yTTGF85tlrUXjFAeKGeZz3lJua90Xdcab9LHM3s94sff8jirak5V9A"
            />
          </div>
          <div className="flex flex-1 flex-col gap-space-sm p-space-lg">
            <div className="flex items-center justify-between gap-space-sm">
              <span className="font-label-md text-label-md text-primary-container">
                Architecture &amp; Performance
              </span>
              <span className="font-label-md text-label-md text-on-surface-variant">
                6 min read
              </span>
            </div>
            <h3 className="font-headline-sm text-headline-sm text-on-surface group-hover:underline">
              Scaling Micro-Frontends &amp; Core Web Vitals for Live Streaming
            </h3>
            <p className="line-clamp-3 font-body-md text-body-md text-on-surface-variant">
              How we decoupled a monolithic React storefront into independent
              federated remotes, eliminated hydration bottlenecks, and lifted
              mobile Lighthouse performance past 90.
            </p>
            <span className="mt-auto pt-space-sm font-label-lg text-label-lg text-primary-container">
              Read case study →
            </span>
          </div>
        </Link>

        <Link
          className="group flex flex-col overflow-hidden rounded-xl border border-outline-variant bg-surface-container-low transition-colors hover:border-primary-container"
          href="#"
        >
          <div className="aspect-video w-full overflow-hidden border-b border-outline-variant bg-surface-container-lowest">
            <img
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
              alt="Editorial diagram of an AI interface and accessibility audit pipeline"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAZQp3a7yJAzVztlTIG-bV1SamYqAXKxqy6egrCWtvnRxOZfVwPryw6-QpYTealYajaVNXse8Izp18Cvx2LUbEP0iYVHdY_bxYd_-jzRw24mFSrxrnF4ByxVl--XgDtLrfkDoBRZvOZ487xo6mNUsQp38juqZsXiQ-NWEc9CvjOC5Ipj7BfBEe4ONENVo-aVDYnOzgXL1x3cAHEiNe39E5EYfAhFBbt0_pdKxm_FA"
            />
          </div>
          <div className="flex flex-1 flex-col gap-space-sm p-space-lg">
            <div className="flex items-center justify-between gap-space-sm">
              <span className="font-label-md text-label-md text-primary-container">
                AI Systems &amp; Accessibility
              </span>
              <span className="font-label-md text-label-md text-on-surface-variant">
                7 min read
              </span>
            </div>
            <h3 className="font-headline-sm text-headline-sm text-on-surface group-hover:underline">
              Designing Grounded AI Interfaces with 97% WCAG Compliance
            </h3>
            <p className="line-clamp-3 font-body-md text-body-md text-on-surface-variant">
              Building deterministic streaming UI patterns, keyboard-first focus
              management, and automated accessibility gates for enterprise AI
              assistants.
            </p>
            <span className="mt-auto pt-space-sm font-label-lg text-label-lg text-primary-container">
              Read case study →
            </span>
          </div>
        </Link>
      </div>
    </section>
  );
}
