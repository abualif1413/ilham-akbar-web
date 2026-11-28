import { DETAIL_CASE_STUDY_QUERY_RESULT } from "@/sanity/lib/sanity.types";
import ContentBody from "./content-body";
import ContentOverview from "./content-overview";
import PageHeading from "./page-heading";
import CoverImage from "./cover-image";
import Link from "next/link";
import RelatedCaseStudy from "./related-case-study";

export default function CaseStudyDetail({
  title,
  subTitle,
  fieldOfStudy,
  minuteRead,
  dateOfPost,
  skills,
  featuredImage,
  overview,
  mainContent,
  relatedCaseStudy,
}: NonNullable<DETAIL_CASE_STUDY_QUERY_RESULT>) {
  return (
    <div className="flex flex-col w-full">
      <PageHeading
        title={title}
        subTitle={subTitle}
        fieldOfStudy={fieldOfStudy}
        minuteRead={minuteRead}
        dateOfPost={dateOfPost}
        skills={skills}
      />
      <CoverImage featuredImage={featuredImage} />
      <ContentOverview overview={overview} />
      <ContentBody mainContent={mainContent} />
      <RelatedCaseStudy relatedCaseStudy={relatedCaseStudy} />
    </div>
  );
}
