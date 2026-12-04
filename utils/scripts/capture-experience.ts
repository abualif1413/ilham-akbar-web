import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import "dotenv/config";
import { client } from "@/sanity/lib/client";

(async () => {
  const data = await client.fetch(
    `
    *[_type == "experience"]{
  "experienceUrl": "/experience/" + _id,
  role,
  brief,
  bulletPoints,
  detailBulletPoints[]{
    sectionName,
    points,
  },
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

  console.info("success write data");
})();
