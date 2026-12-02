"use client";

import { MAX_CASE_STUDY_ITEMS } from "@/utils/constants";
import classNames from "classnames";
import { LucideArrowLeft, LucideArrowRight } from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

interface PaginationProps {
  totalData: number;
}

export default function Pagination({ totalData }: PaginationProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const currentPage = Number(searchParams.get("page")) || 1;

  const numOfPage = Math.ceil(totalData / MAX_CASE_STUDY_ITEMS);

  const movePage = (moveTo: "prev" | "next" | "page", page?: number) => {
    let newPage = page ?? 1;
    if (moveTo !== "page") {
      newPage = moveTo === "prev" ? currentPage - 1 : currentPage + 1;
    }
    const params = new URLSearchParams(searchParams.toString());

    params.set("page", newPage.toString());
    router.push(`${pathname}?${params.toString()}`);
  };

  const enableClassName =
    "px-space-md py-space-xs rounded-lg border border-outline-variant font-label-md text-label-md text-on-surface hover:bg-surface-container transition-colors inline-flex items-center gap-1 cursor-pointer";
  const disableClassName =
    "px-space-md py-space-xs rounded-lg border border-outline-variant/50 font-label-md text-label-md opacity-80 cursor-not-allowed text-on-surface-variant inline-flex items-center gap-1";
  const activeClassName =
    "w-8 h-8 rounded-lg bg-on-surface text-surface font-label-md text-label-md font-semibold flex items-center justify-center";
  const inactiveClassName =
    "w-8 h-8 rounded-lg bg-surface-container-high text-on-surface hover:bg-surface-container-highest font-label-md text-label-md transition-colors flex items-center justify-center cursor-pointer";

  return (
    <div className="flex flex-col sm:flex-row items-center justify-between gap-space-md pt-space-lg border-t border-outline-variant/40 mt-space-md">
      <span className="font-label-md text-label-md text-on-surface-variant order-2 sm:order-1">
        Page {currentPage} of {numOfPage}
      </span>
      <nav
        aria-label="Pagination"
        className="flex items-center gap-space-xs order-1 sm:order-2"
      >
        <button
          className={classNames({
            [disableClassName]: currentPage === 1,
            [enableClassName]: currentPage !== 1,
          })}
          type="button"
          disabled={currentPage === 1}
          onClick={() => void movePage("prev")}
        >
          <span className="text-[16px]">
            <LucideArrowLeft />
          </span>
          <span>Previous</span>
        </button>
        {getPaginationItems(numOfPage, currentPage).map((page) => {
          if (typeof page === "number") {
            return (
              <button
                className={
                  page === currentPage ? activeClassName : inactiveClassName
                }
                type="button"
                disabled={currentPage === page}
                onClick={() => void movePage("page", page)}
                key={page}
              >
                {page}
              </button>
            );
          } else {
            return (
              <span
                className="px-1 text-on-surface-variant font-label-md text-label-md"
                key={page}
              >
                …
              </span>
            );
          }
        })}
        <button
          className={classNames({
            [disableClassName]: currentPage === numOfPage,
            [enableClassName]: currentPage !== numOfPage,
          })}
          type="button"
          onClick={() => void movePage("next")}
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

type PageItem = number | "ellipsis";

/**
 * Computes visible page numbers and ellipses using boundary and sibling windows.
 * Pattern based on MUI's `usePagination` model:
 * https://mui.com/material-ui/react-pagination/
 */
const getPaginationItems = (
  totalPages: number,
  currentPage: number,
  siblingCount = 1,
  boundaryCount = 1,
): PageItem[] => {
  if (totalPages <= 0) return [];

  const clampedCurrent = Math.min(Math.max(currentPage, 1), totalPages);
  const range = (start: number, end: number) =>
    Array.from({ length: end - start + 1 }, (_, i) => start + i);

  const totalNumbersShown = boundaryCount * 2 + siblingCount * 2 + 3;
  if (totalPages <= totalNumbersShown) {
    return range(1, totalPages);
  }

  const startPages = range(1, Math.min(boundaryCount, totalPages));
  const endPages = range(
    Math.max(totalPages - boundaryCount + 1, boundaryCount + 1),
    totalPages,
  );

  const siblingsStart = Math.max(
    Math.min(
      clampedCurrent - siblingCount,
      totalPages - boundaryCount - siblingCount * 2 - 1,
    ),
    boundaryCount + 2,
  );

  const siblingsEnd = Math.min(
    Math.max(
      clampedCurrent + siblingCount,
      boundaryCount + siblingCount * 2 + 2,
    ),
    totalPages - boundaryCount - 1,
  );

  const items: PageItem[] = [...startPages];

  if (siblingsStart > boundaryCount + 2) {
    items.push("ellipsis");
  } else if (boundaryCount + 1 < totalPages - boundaryCount) {
    items.push(boundaryCount + 1);
  }

  items.push(...range(siblingsStart, siblingsEnd));

  if (siblingsEnd < totalPages - boundaryCount - 1) {
    items.push("ellipsis");
  } else if (totalPages - boundaryCount > boundaryCount) {
    items.push(totalPages - boundaryCount);
  }

  items.push(...endPages);

  return items;
};
