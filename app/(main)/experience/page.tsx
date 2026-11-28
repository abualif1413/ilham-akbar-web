import { pageQuery } from "@/utils/queries/page-query";
import DynamicPage from "../../../components/page-modules/dynamic-page";
import { notFound } from "next/navigation";
import { stegaClean } from "next-sanity";

export default async function Experience() {
  "use cache";

  const experiencePage = await pageQuery("Experience");

  if (!experiencePage) {
    return notFound();
  }

  return <DynamicPage {...stegaClean(experiencePage)} />;
}
