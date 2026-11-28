import { SchemaTypeDefinition } from "sanity";

export const experienceSchema: SchemaTypeDefinition = {
  name: "experience",
  title: "Experience",
  type: "document",
  fields: [
    {
      name: "title",
      title: "Title",
      type: "string",
    },
    {
      name: "from",
      title: "From",
      type: "date",
    },
    {
      name: "until",
      title: "Until",
      type: "date",
    },
    {
      name: "company",
      title: "Company",
      type: "string",
    },
    {
      name: "via",
      title: "Via / Agency / Outsourcing",
      type: "string",
    },
    {
      name: "role",
      title: "Role",
      type: "string",
    },
    {
      name: "brief",
      title: "Brief",
      type: "text",
    },
    {
      name: "locationDescription",
      title: "Location Description",
      type: "string",
    },
    {
      name: "bulletPoints",
      title: "Bullet Points",
      type: "array",
      of: [{ type: "text" }],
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
      name: "impactBoards",
      title: "Impact Boards",
      type: "array",
      of: [
        {
          name: "impactBoardItem",
          title: "Impact Board Item",
          type: "document",
          fields: [
            {
              name: "metric",
              title: "Metric",
              type: "string",
            },
            {
              name: "headline",
              title: "Headline",
              type: "string",
            },
            {
              name: "hook",
              title: "Hook",
              type: "string",
            },
            {
              name: "category",
              title: "Category",
              type: "string",
            },
          ],
        },
      ],
    },
    {
      name: "relatedCaseStudy",
      title: "Related Case Study",
      type: "reference",
      to: [{ type: "caseStudy" }],
    },
  ],
};
