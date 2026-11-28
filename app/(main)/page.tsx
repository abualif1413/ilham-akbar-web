import { pageQuery } from "@/utils/queries/page-query";
import HomePage from "../../components/page-modules/dynamic-page";
import { notFound } from "next/navigation";
import { stegaClean } from "next-sanity";

export default async function Home() {
  "use cache";

  const homePage = await pageQuery("Home");

  if (!homePage) {
    return notFound();
  }

  return <HomePage {...stegaClean(homePage)} />;
}
