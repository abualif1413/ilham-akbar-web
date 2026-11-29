import { SchemaTypeDefinition } from "sanity";

export const selectedExperienceSchema: SchemaTypeDefinition = {
  name: "selectedExperience",
  title: "Selected Experience",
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
