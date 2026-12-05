import { SchemaTypeDefinition } from "sanity";

export const selectedExpertiseSchema: SchemaTypeDefinition = {
  name: "selectedExpertise",
  title: "Selected Expertise",
  type: "document",
  fields: [
    {
      name: "title",
      title: "title",
      type: "string",
    },
    {
      name: "expertises",
      title: "Expertises",
      type: "array",
      of: [
        {
          type: "reference",
          to: [
            {
              type: "expertise",
            },
          ],
        },
      ],
    },
  ],
};
