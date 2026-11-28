import { sanityFetch } from "@/sanity/lib/live";
import { defineQuery } from "next-sanity";

const CASE_STUDIES_QUERY = defineQuery(`
*[_type == "caseStudy"] | order(dateOfPost desc, _createdAt desc) [$from...$to]{
  ...
}
`);

const CASE_STUDIES_COUNT_QUERY = defineQuery(`
  count(*[_type == "caseStudy"] | order(dateOfPost desc, _createdAt desc))
`);

export const caseStudiesQuery = async ({
  from,
  to,
}: {
  from: number;
  to: number;
}) => {
  const { data } = await sanityFetch({
    query: CASE_STUDIES_QUERY,
    params: {
      from,
      to,
    },
  });

  return data;
};

export const caseStudiesCountQuery = async () => {
  const { data } = await sanityFetch({
    query: CASE_STUDIES_COUNT_QUERY,
    params: {},
  });

  return data;
};
