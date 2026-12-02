import { LucideArrowLeft, LucideArrowRight } from "lucide-react";

export default function PaginationSkeleton() {
  return (
    <div className="flex flex-col sm:flex-row items-center justify-between gap-space-md pt-space-lg border-t border-outline-variant/40 mt-space-md">
      <div className="w-20 h-4 rounded bg-surface-container-high animate-pulse order-2 sm:order-1"></div>
      <nav
        aria-label="Pagination"
        className="flex items-center gap-space-xs order-1 sm:order-2 opacity-60 pointer-events-none"
      >
        <button
          className="px-space-md py-space-xs rounded-lg border border-outline-variant/50 font-label-md text-label-md text-on-surface-variant cursor-not-allowed inline-flex items-center gap-1"
          disabled={true}
          type="button"
        >
          <span className="text-[16px]">
            <LucideArrowLeft />
          </span>
          <span>Previous</span>
        </button>
        <div className="w-8 h-8 rounded-lg bg-surface-container-high animate-pulse"></div>
        <div className="w-8 h-8 rounded-lg bg-surface-container-high animate-pulse"></div>
        <div className="w-8 h-8 rounded-lg bg-surface-container-high animate-pulse"></div>
        <span className="px-1 text-on-surface-variant font-label-md text-label-md">
          …
        </span>
        <div className="w-8 h-8 rounded-lg bg-surface-container-high animate-pulse"></div>
        <button
          className="px-space-md py-space-xs rounded-lg border border-outline-variant font-label-md text-label-md text-on-surface cursor-not-allowed inline-flex items-center gap-1"
          disabled={true}
          type="button"
        >
          <span>Next</span>
          <span className="text-[16px]">
            <LucideArrowRight />
          </span>
        </button>
      </nav>
    </div>
  );
}
