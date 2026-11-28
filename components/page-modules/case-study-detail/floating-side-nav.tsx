import { DETAIL_CASE_STUDY_QUERY_RESULT } from "@/sanity/lib/sanity.types";
import { CONTENT_SECTION_ID } from "@/utils/constants";
import classNames from "classnames";
import Link from "next/link";

export default function FloatingSideNav({
  mainContent,
  visitedSection,
}: Pick<NonNullable<DETAIL_CASE_STUDY_QUERY_RESULT>, "mainContent"> & {
  visitedSection: string;
}) {
  if (!mainContent || mainContent.length === 0) {
    return null;
  }

  return (
    <aside className="hidden lg:block lg:col-span-3">
      <nav
        aria-label="Table of Contents"
        className="sticky top-28 flex flex-col gap-3"
      >
        <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider mb-1">
          Contents
        </span>
        {mainContent.map((content) => (
          <Link
            className={classNames(
              "font-label-md text-label-md hover:text-primary transition-colors py-1",
              {
                "text-on-surface-variant": content._key !== visitedSection,
                "text-primary font-semibold": content._key === visitedSection,
              },
            )}
            href={`#${CONTENT_SECTION_ID}_${content._key}`}
            key={content._key}
          >
            {content.mainContentItemTitle}
          </Link>
        ))}
      </nav>
    </aside>
  );
}
