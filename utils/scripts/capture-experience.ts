import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import "dotenv/config";
import {
  EXPERIENCE_FOR_RAG_QUERY,
  experienceQuery,
} from "../queries/experience";
import { client } from "@/sanity/lib/client";
import { EXPERIENCE_QUERY_RESULT } from "@/sanity/lib/sanity.types";
import { EXPERIMENTAL_API_WARNING } from "next-sanity";

(async () => {
  const data = await client.fetch(
    `
    *[_type == "experience"]{
  "experienceUrl": "/experience/" + _id,
  role,
  brief,
  bulletPoints,
  company,
  via,
  locationDescription,
  from,
  until,
  relatedCaseStudy-> {
    "caseStudyUrl": "/case-study/" + _id,
    title,
    subTitle,
  },
  skills,
}
    `,
  );

  const outputPath = path.resolve(
    process.cwd(),
    "utils/generated/capture-experience.json",
  );

  await mkdir(path.dirname(outputPath), { recursive: true });
  await writeFile(outputPath, JSON.stringify(data), "utf-8");

  console.log("success write data");
})();
