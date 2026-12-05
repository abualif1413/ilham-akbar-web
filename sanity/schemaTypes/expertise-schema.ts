import { SchemaTypeDefinition } from "sanity";

export const expertiseSchema: SchemaTypeDefinition = {
  name: "expertise",
  title: "Expertise",
  type: "document",
  fields: [
    {
      name: "baseField",
      title: "Base field",
      type: "string",
    },
    {
      name: "expertiseDetail",
      title: "Expertise Detail",
      type: "string",
    },
    {
      name: "expertiseDescription",
      title: "Expertise Description",
      type: "text",
    },
    {
      name: "skills",
      title: "Skills",
      type: "array",
      of: [{ type: "string" }],
      options: {
        layout: "tags",
      },
    },
    {
      name: "experiences",
      title: "Experiences",
      type: "array",
      of: [{ type: "reference", to: [{ type: "experience" }] }],
    },
    {
      name: "relatedCaseStudy",
      title: "Related Case Study",
      type: "reference",
      to: [{ type: "caseStudy" }],
    },
  ],
  preview: {
    select: {
      expertiseDetail: "expertiseDetail",
    },
    prepare({ expertiseDetail }) {
      return {
        title: expertiseDetail || "Untitled",
      };
    },
  },
};
