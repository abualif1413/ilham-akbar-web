import { sanityFetch } from "@/sanity/lib/live";
import { defineQuery } from "next-sanity";

const DETAIL_CASE_STUDY_QUERY = defineQuery(`
*[_type == "caseStudy" && _id == $caseStudyId][0]{
  ...,
  relatedCaseStudy -> {
    _id,
    title,
    subTitle
  }
}
`);

export const detailCaseStudyQuery = async (caseStudyId: string) => {
  const { data } = await sanityFetch({
    query: DETAIL_CASE_STUDY_QUERY,
    params: {
      caseStudyId,
    },
  });

  return data;
};
