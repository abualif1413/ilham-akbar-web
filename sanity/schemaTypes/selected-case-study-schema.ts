import { SchemaTypeDefinition } from "sanity";

export const selectedCaseStudySchema: SchemaTypeDefinition = {
  name: "selectedCaseStudy",
  title: "Selected Case Study",
  type: "document",
  fields: [
    {
      name: "title",
      title: "title",
      type: "string",
    },
    {
      name: "caseStudies",
      title: "Case Studies",
      type: "array",
      of: [
        {
          type: "reference",
          to: [
            {
              type: "caseStudy",
            },
          ],
        },
      ],
    },
  ],
};
