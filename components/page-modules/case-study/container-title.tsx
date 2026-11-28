"use client";

import { MAX_CASE_STUDY_ITEMS } from "@/utils/constants";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";

export default function ContainerTitle({
  isLoading,
  totalData = 0,
}: {
  isLoading: boolean;
  totalData?: number;
}) {
  return (
    <Suspense>
      <ContainerTitleComponent isLoading={isLoading} totalData={totalData} />
    </Suspense>
  );
}

function ContainerTitleComponent({
  isLoading,
  totalData = 0,
}: {
  isLoading: boolean;
  totalData?: number;
}) {
  const searchParams = useSearchParams();
  const currentPage = Number(searchParams.get("page")) || 1;
  const showingFrom = (currentPage - 1) * MAX_CASE_STUDY_ITEMS + 1;
  const showingUntil = Math.min(
    totalData,
    showingFrom + MAX_CASE_STUDY_ITEMS - 1,
  );

  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-space-xs pb-space-xs border-b border-outline-variant/40">
      <div className="flex items-baseline gap-space-sm">
        <h3 className="font-headline-sm text-headline-sm text-on-surface font-semibold tracking-tight">
          All Case Studies
        </h3>
        <span className="font-label-sm text-label-sm text-on-surface-variant font-medium">
          (Archive)
        </span>
      </div>
      {isLoading ? (
        <span className="font-label-md text-label-md text-on-surface-variant">
          <span className="inline-flex items-center gap-2">
            <span className="w-32 h-4 rounded bg-surface-container-high animate-pulse inline-block" />
          </span>
        </span>
      ) : (
        <span className="font-label-md text-label-md text-on-surface-variant">
          Showing {showingFrom}–{showingUntil} of {totalData} case studies
        </span>
      )}
    </div>
  );
}
