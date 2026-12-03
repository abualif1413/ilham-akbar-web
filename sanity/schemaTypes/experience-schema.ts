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
      name: "detailBulletPoints",
      title: "Detail Bullet Points",
      type: "array",
      of: [
        {
          type: "document",
          fields: [
            {
              name: "sectionName",
              title: "Section Name",
              type: "string",
            },
            {
              name: "points",
              title: "Points",
              type: "array",
              of: [{ type: "string" }],
            },
          ],
        },
      ],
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
      name: "shippedWork",
      title: "Shipped Work",
      type: "array",
      of: [
        {
          name: "shippedWorkItem",
          title: "Shipped Work Items",
          type: "document",
          fields: [
            {
              name: "url",
              title: "URL",
              type: "url",
              validation: (Rule) =>
                Rule.uri({
                  scheme: ["http", "https"],
                  allowRelative: true,
                }),
            },
            {
              name: "title",
              title: "Title",
              type: "string",
            },
            {
              name: "description",
              title: "Description",
              type: "string",
            },
            {
              name: "ogImage",
              title: "OG Image",
              type: "url",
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
