"use client";

import { DETAIL_EXPERIENCE_QUERY_RESULT } from "@/sanity/lib/sanity.types";
import classNames from "classnames";
import { LucideChevronDown, LucidePlus } from "lucide-react";
import { useState } from "react";

export default function AccordionResumePoint({
  sectionName,
  points,
}: {
  sectionName?: string | undefined;
  points?: string[] | undefined;
}) {
  const [isExpanded, setIsExpanded] = useState(false);

  if (!sectionName || !points || points.length === 0) {
    return null;
  }
  return (
    <div className="border-b border-outline-variant/40">
      <button
        type="button"
        aria-expanded="false"
        className="w-full flex items-center justify-between gap-space-md text-left group cursor-pointer py-5"
        onClick={() => setIsExpanded((prev) => !prev)}
      >
        <span className="text-on-surface group-hover:text-primary-container transition-colors text-lg font-medium tracking-tight">
          {sectionName}
        </span>
        <span
          className={classNames(
            "text-on-surface-variant group-hover:text-primary-container transition-all",
            {
              "rotate-180": isExpanded,
            },
          )}
        >
          <LucideChevronDown size={20} />
        </span>
      </button>
      <div
        className={classNames("grid transition-all duration-275", {
          "grid-rows-[0fr]": !isExpanded,
          "grid-rows-[1fr] pb-space-lg": isExpanded,
        })}
      >
        {points && points.length > 0 && (
          <ul className="flex flex-col gap-space-sm font-body-lg text-body-lg text-on-surface list-disc pl-5 marker:text-primary-container overflow-hidden">
            {points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
