import { sanityFetch } from "@/sanity/lib/live";
import { defineQuery } from "next-sanity";

export const EXPERIENCE_FOR_RAG_QUERY = `
*[_type == "experience"]{
  _id,
  brief,
  bulletPoints,
  company,
  via,
  locationDescription,
  from,
  until,
  relatedCaseStudy-> {
    _id,
    title,
    subTitle,
  },
  skills,
}
`;

const EXPERIENCE_QUERY = defineQuery(`
*[_type == "experience"]{
  ...
}
`);

export const experienceQuery = async () => {
  const { data } = await sanityFetch({
    query: EXPERIENCE_QUERY,
    params: {},
  });

  return data;
};
