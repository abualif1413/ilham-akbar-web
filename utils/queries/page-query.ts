import { sanityFetch } from "@/sanity/lib/live";
import { defineQuery } from "next-sanity";
import { cache } from "react";

const PAGE_QUERY = defineQuery(`
*[_type == "page" && title == $title][0]{
  _id,
  title,
  components[]->{
    _id,
    _type,
    _type == "heroContent" => {
      siteWideTitle,
      heroText,
      heroDescription,
      heroCTA[]{
        _key,
        heroCtaLabel,
        heroCtaUrl,
        heroCtaType
      },
      videoHook{
        videoUrl,
        videoCaption
      }
    },
    _type == "impactStrip" => {
      title,
      impactList[]{
        _key,
        impactValue,
        impactDescription
      }
    },
    _type == "selectedExperience" => {
      title,
      experiences[]->{
        _id,
        title,
        from,
        until,
        company,
        via,
        role,
        brief,
        bulletPoints,
        skills,
        locationDescription
      }
    },
    _type == "selectedCaseStudy" => {
      ...,
      caseStudies[]->{
        _id,
        title,
        subTitle,
        fieldOfStudy,
        featuredImage,
        minuteRead
      }
    },
    _type == "selectedExpertise" => {
      title,
      expertises[]->{
        _id,
        baseField,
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
        },
        expertiseDescription,
        expertiseDetail,
        skills,
      }
    },
    _type == "pageHeading" => {
      heading,
      subHeading
    },
    _type == "detailExperience" => {
      title,
      experiences[]->{
        _id,
        title,
        from,
        until,
        company,
        via,
        role,
        brief,
        bulletPoints,
        skills,
        locationDescription
      }
    }
  }
}
`);

export const pageQuery = cache(async (pageTitle: string) => {
  const { data } = await sanityFetch({
    query: PAGE_QUERY,
    params: {
      title: pageTitle,
    },
  });

  return data;
});
