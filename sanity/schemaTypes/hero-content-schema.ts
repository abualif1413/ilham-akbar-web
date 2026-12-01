import { SchemaTypeDefinition } from "sanity";

export const heroContentSchema: SchemaTypeDefinition = {
  name: "heroContent",
  title: "Hero Content",
  type: "document",
  fields: [
    {
      name: "siteWideTitle",
      title: "Site wide title",
      type: "string",
    },
    {
      name: "heroText",
      title: "Hero Text",
      type: "string",
    },
    {
      name: "heroDescription",
      title: "Hero Description",
      type: "string",
    },
    {
      name: "heroCTA",
      title: "CTA",
      type: "array",
      of: [{ type: "cta" }],
    },
    {
      name: "videoHook",
      title: "Video Hook",
      type: "document",
      fields: [
        {
          name: "videoUrl",
          title: "Video URL",
          type: "string",
        },
        {
          name: "videoCaption",
          title: "Video Caption",
          type: "string",
        },
      ],
    },
  ],
};
