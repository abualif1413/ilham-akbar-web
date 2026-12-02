import { LucideImage } from "lucide-react";

export default function CaseStudyCardSkeleton() {
  return (
    <article className="flex flex-col justify-between bg-surface-container-lowest rounded-xl border border-outline-variant/30 overflow-hidden shadow-sm animate-pulse">
      <div className="flex flex-col">
        <div className="w-full aspect-[16/10] overflow-hidden bg-surface-container-high relative flex items-center justify-center">
          <span className="text-[32px] text-outline-variant/60">
            <LucideImage />
          </span>
        </div>
        <div className="p-space-md flex flex-col gap-space-sm">
          <div className="flex items-center justify-between">
            <div className="w-28 h-3.5 rounded bg-surface-container-high"></div>
            <div className="w-14 h-3.5 rounded bg-surface-container-high"></div>
          </div>
          <div className="flex flex-col gap-2 mt-1">
            <div className="w-full h-5 rounded bg-surface-container-high"></div>
            <div className="w-3/4 h-5 rounded bg-surface-container-high"></div>
          </div>
          <div className="flex flex-col gap-1.5 mt-2">
            <div className="w-full h-3 rounded bg-surface-container-high/60"></div>
            <div className="w-full h-3 rounded bg-surface-container-high/60"></div>
            <div className="w-1/2 h-3 rounded bg-surface-container-high/60"></div>
          </div>
        </div>
      </div>
      <div className="px-space-md pb-space-md pt-2">
        <div className="w-28 h-4 rounded bg-surface-container-high"></div>
      </div>
    </article>
  );
}
