import { sanityFetch } from "@/sanity/lib/live";
import { defineQuery } from "next-sanity";
import { cache } from "react";

const EXPERTISE_QUERY = defineQuery(`
*[_type == "expertise"] | order(_createdAt asc){
  ...,
  experiences[]->{
    _id,
    title,
    from,
    until,
    role,
    company,
  },
  relatedCaseStudy->{
    _id,
    title,
    subTitle,
  }
}
`);

export const expertiseQuery = cache(async () => {
  const { data } = await sanityFetch({
    query: EXPERTISE_QUERY,
    params: {},
  });

  return data;
});
