import { urlFor } from "@/sanity/lib/image";
import { DETAIL_CASE_STUDY_QUERY_RESULT } from "@/sanity/lib/sanity.types";
import Image from "next/image";

export default function CoverImage({
  featuredImage,
}: Pick<NonNullable<DETAIL_CASE_STUDY_QUERY_RESULT>, "featuredImage">) {
  if (!featuredImage || !featuredImage.asset) {
    return null;
  }
  return (
    <figure className="w-full max-w-[1120px] mx-auto px-margin mb-16 flex flex-col gap-3">
      <div className="w-full relative aspect-video">
        <Image
          className="object-contain"
          alt={featuredImage.alt ?? ""}
          src={urlFor(featuredImage?.asset).url()}
          fetchPriority="high"
          fill
          loading="eager"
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
