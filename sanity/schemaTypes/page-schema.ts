import { SchemaTypeDefinition } from "sanity";

export const pageSchema: SchemaTypeDefinition = {
  name: "page",
  title: "Page",
  type: "document",
  fields: [
    {
      name: "title",
      title: "Title",
      type: "string",
    },
    {
      name: "components",
      title: "Components",
      type: "array",
      of: [
        {
          type: "reference",
          to: [
            {
              type: "heroContent",
            },
            {
              type: "impactStrip",
            },
            {
              type: "selectedExperience",
            },
            {
              type: "selectedCaseStudy",
            },
            {
              type: "selectedExpertise",
            },
            {
              type: "detailExperience",
            },
            {
              type: "pageHeading",
            },
          ],
        },
      ],
    },
  ],
};
