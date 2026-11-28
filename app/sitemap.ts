import { BASE_URL } from "@/utils/constants";
import { caseStudiesQuery } from "@/utils/queries/case-study-query";
import { pageQuery } from "@/utils/queries/page-query";
import type { MetadataRoute } from "next";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  "use cache";

  const [experiencePage, caseStudyPage] = await Promise.all([
    pageQuery("Experience"),
    caseStudiesQuery({ from: 0, to: 10 }),
  ]);

  const companies = experiencePage?.components?.filter(
    (component) => component._type === "detailExperience",
  );

  const detailExperiencePages: MetadataRoute.Sitemap = !companies
    ? []
    : !companies[0] || !companies[0].experiences
      ? []
      : companies[0].experiences?.map((experience) => ({
          url: `${BASE_URL}/experience/${experience._id}`,
          lastModified: new Date(),
        }));

  const detailCaseStudyPages: MetadataRoute.Sitemap = caseStudyPage.map(
    (caseStudy) => ({
      url: `${BASE_URL}/case-study/${caseStudy._id}`,
      lastModified: caseStudy._updatedAt,
    }),
  );

  return [
    { url: BASE_URL, lastModified: new Date() },
    { url: `${BASE_URL}/experience`, lastModified: new Date() },
    { url: `${BASE_URL}/case-study`, lastModified: new Date() },
    ...detailExperiencePages,
    ...detailCaseStudyPages,
  ];
}
