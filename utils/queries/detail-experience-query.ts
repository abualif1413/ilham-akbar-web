import { sanityFetch } from "@/sanity/lib/live";
import { defineQuery } from "next-sanity";
import { cache } from "react";

const DETAIL_EXPERIENCE_QUERY = defineQuery(`
*[_type == "experience" && _id == $experienceId][0]{
  ...,
  relatedCaseStudy -> {
    _id,
    title,
    subTitle
  }
}
`);

export const detailExperienceQuery = cache(async (experienceId: string) => {
  const { data } = await sanityFetch({
    query: DETAIL_EXPERIENCE_QUERY,
    params: {
      experienceId,
    },
  });

  return data;
});
