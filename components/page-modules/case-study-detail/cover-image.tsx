import { urlFor } from "@/sanity/lib/image";
import { DETAIL_CASE_STUDY_QUERY_RESULT } from "@/sanity/lib/sanity.types";

export default function CoverImage({
  featuredImage,
}: Pick<NonNullable<DETAIL_CASE_STUDY_QUERY_RESULT>, "featuredImage">) {
  if (!featuredImage || !featuredImage.asset) {
    return null;
  }
  return (
    <figure className="content-visibility-auto w-full max-w-[1120px] mx-auto px-margin mb-16 flex flex-col gap-3">
      <div className="w-full overflow-hidden rounded-xl border border-outline-variant shadow-sm">
        <img
          className="w-full h-80 md:h-auto object-cover"
          alt={featuredImage.alt}
          src={urlFor(featuredImage?.asset).url()}
          fetchPriority="high"
        />
      </div>
      {featuredImage.caption && (
        <figcaption className="font-label-md text-label-md text-on-surface-variant text-center">
          {featuredImage.caption}
        </figcaption>
      )}
    </figure>
  );
}
