import Carousel from "@/components/shared/carousel";
import { LucideMinus } from "lucide-react";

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
  if (!impactBoards) {
    return null;
  }

  return (
    <Carousel
      headingElement={
        <div className="flex items-center gap-space-sm">
          <span className="font-label-sm text-label-sm uppercase tracking-wider text-primary-container font-semibold">
            Key Impact Metrics
          </span>
          <LucideMinus size={8} />
          <span className="text-on-surface-variant font-label-sm text-label-sm">
            Swipe or scroll
          </span>
        </div>
      }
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
    </Carousel>
  );
}
