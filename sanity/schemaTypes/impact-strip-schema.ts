import { SchemaTypeDefinition } from "sanity";

export const impactStripSchema: SchemaTypeDefinition = {
  name: "impactStrip",
  title: "Impact Strip",
  type: "document",
  fields: [
    {
      name: "title",
      title: "Title",
      type: "string",
    },
    {
      name: "impactList",
      title: "Impact List",
      type: "array",
      of: [
        {
          type: "document",
          name: "impactItem",
          title: "Impact Item",
          fields: [
            {
              type: "string",
              name: "impactValue",
              title: "Impact Value",
            },
            {
              type: "string",
              name: "impactDescription",
              title: "Impact Description",
            },
          ],
        },
      ],
    },
  ],
};
