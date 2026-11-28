import { SchemaTypeDefinition } from "sanity";

export const pageHeadingSchema: SchemaTypeDefinition = {
  name: "pageHeading",
  title: "Page Heading",
  type: "document",
  fields: [
    {
      name: "heading",
      title: "Heading",
      type: "string",
    },
    {
      name: "subHeading",
      title: "Sub Heading",
      type: "string",
    },
  ],
};
