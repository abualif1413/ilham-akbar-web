import { SchemaTypeDefinition } from "sanity";

export const detailExperienceSchema: SchemaTypeDefinition = {
  name: "detailExperience",
  title: "Detail Experience",
  type: "document",
  fields: [
    {
      name: "title",
      title: "title",
      type: "string",
    },
    {
      name: "experiences",
      title: "Experiences",
      type: "array",
      of: [
        {
          type: "reference",
          to: [
            {
              type: "experience",
            },
          ],
        },
      ],
    },
  ],
};
