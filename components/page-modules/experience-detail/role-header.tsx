import { DETAIL_EXPERIENCE_QUERY_RESULT } from "@/sanity/lib/sanity.types";
import { format } from "date-fns";

export default function RoleHeader({
  company,
  via,
  from,
  until,
  role,
  locationDescription,
}: Partial<NonNullable<DETAIL_EXPERIENCE_QUERY_RESULT>>) {
  const [locationType, locationName, timeZone] =
    locationDescription?.split("|") ?? [];

  return (
    <header className="flex flex-col gap-space-sm">
      <div className="flex flex-wrap items-center gap-space-sm">
        <span className="font-label-md text-label-md uppercase tracking-wider text-on-surface font-semibold">
          {company}
        </span>
        {via && (
          <span className="inline-flex items-center px-2 py-0.5 rounded-lg border border-outline-variant bg-surface-container-low font-label-sm text-label-sm text-on-surface-variant">
            via {via}
          </span>
        )}
        {from && until && (
          <>
            <span className="text-on-surface-variant font-label-md text-label-md">
              ·
            </span>
            <span className="font-label-md text-label-md uppercase tracking-wider text-on-surface-variant">
              {format(from, "MMM yyyy")} – {format(until, "MMM yyyy")}
            </span>
          </>
        )}
      </div>
      <h1 className="font-headline-lg text-headline-lg text-on-surface">
        {role}
      </h1>
      {locationDescription && (
        <p className="font-body-lg text-body-lg text-on-surface-variant">
          {locationType && <>{locationType.trim()}</>} (
          {locationName && <>{locationName.trim()}</>}
          {timeZone && <> – {timeZone.trim()}</>})
        </p>
      )}
    </header>
  );
}
