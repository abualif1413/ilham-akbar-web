import ExperienceDetail from "@/components/page-modules/experience-detail";
import { detailExperienceQuery } from "@/utils/queries/detail-experience-query";
import { stegaClean } from "next-sanity";
import { redirect } from "next/navigation";

export const instant = false;

export default async function ExperienceDetailPage({
  params,
}: {
  params: Promise<{ experienceId: string }>;
}) {
  "use cache";

  const { experienceId } = await params;

  const detailExperiencePage = await detailExperienceQuery(experienceId);

  if (!detailExperiencePage) {
    return redirect("/404");
  }
  return <ExperienceDetail {...stegaClean(detailExperiencePage)} />;
}
