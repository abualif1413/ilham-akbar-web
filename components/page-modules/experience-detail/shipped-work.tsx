import ListView from "@/components/shared/list-view";
import { DETAIL_EXPERIENCE_QUERY_RESULT } from "@/sanity/lib/sanity.types";
import { LucideSquareArrowUpRightExit } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

function ShippedCard({
  url,
  title,
  description,
  ogImage,
}: {
  url?: string;
  title?: string;
  description?: string;
  ogImage?: string;
}) {
  return (
    <div className="group bg-surface-container-low border border-outline-variant hover:border-primary-container rounded-xl overflow-hidden transition-colors flex flex-col md:flex-row">
      <div className="w-full md:w-80 shrink-0 bg-surface-container border-b md:border-b-0 md:border-r border-outline-variant p-space-md flex flex-col justify-between aspect-[1200/630]">
        <div className="bg-surface border border-outline-variant rounded-lg p-3 flex flex-col gap-2 my-auto shadow-sm aspect-1200/630 relative">
          {ogImage ? (
            <img
              src={ogImage}
              loading="lazy"
              className="absolute w-full h-full object-cover top-0 left-0"
              alt={title}
            />
          ) : (
            <div className="absolute w-full h-full grid place-items-center top-0 left-0">
              <span className="font-mono text-label-sm text-on-surface-variant font-medium tracking-wide uppercase select-none">
                No Image Preview
              </span>
            </div>
          )}
        </div>
      </div>
      <div className="p-space-lg flex flex-col justify-between flex-1 gap-space-md">
        <div className="flex flex-col gap-space-xs">
          {title && (
            <h3 className="font-title-lg text-title-lg text-on-surface group-hover:text-primary-container transition-colors pt-space-xs">
              {title}
            </h3>
          )}
          {description && (
            <p className="font-body-md text-body-md text-on-surface-variant pt-space-xs">
              {description}
            </p>
          )}
        </div>
        {url && (
          <Link
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-label-md text-label-md text-primary-container hover:underline font-semibold"
          >
            <div className="flex items-center justify-between gap-space-sm pt-space-sm border-t border-outline-variant/40">
              <span className="font-label-sm text-label-sm text-on-surface-variant font-mono">
                {url}
              </span>
              <span>Visit Website</span>{" "}
              <span aria-hidden="true">
                <LucideSquareArrowUpRightExit />
              </span>
            </div>
          </Link>
        )}
      </div>
    </div>
  );
}

export default function ShippedWork({
  shippedWork,
}: Pick<NonNullable<DETAIL_EXPERIENCE_QUERY_RESULT>, "shippedWork">) {
  if (!shippedWork || shippedWork.length === 0) {
    return null;
  }
  return (
    <div className="flex flex-col gap-space-lg">
      <div className="flex flex-col gap-space-xs">
        <div className="font-label-sm text-label-sm uppercase tracking-wider text-primary font-semibold">
          Production Deliverables
        </div>

        <h2 className="font-headline-sm text-headline-sm text-on-surface">
          Production web applications I designed and delivered during this role.
        </h2>
        <p className="font-body-md text-body-md text-on-surface-variant">
          Production web applications I designed and delivered during this role.
          Each card is a live preview of the site.
          <br />
          Note: Some sites may be temporarily unavailable or restricted.
        </p>
      </div>

      <ListView
        items={shippedWork}
        keyField="_key"
        gap="md"
        hasSeparator={false}
        renderElement={(work) => (
          <ShippedCard
            key={work._key}
            url={work.url}
            title={work.title}
            description={work.description}
            ogImage={work.ogImage}
          />
        )}
      />
    </div>
  );
}
