import { defineArrayMember, SchemaTypeDefinition } from "sanity";

export const caseStudySchema: SchemaTypeDefinition = {
  name: "caseStudy",
  title: "Case Study",
  type: "document",
  fields: [
    {
      name: "title",
      title: "Title",
      type: "string",
    },
    {
      name: "subTitle",
      title: "Sub Title",
      type: "string",
    },
    {
      name: "fieldOfStudy",
      title: "Field of Study",
      type: "string",
      options: {
        list: [
          { title: "Frontend Engineering", value: "Frontend Engineering" },
          { title: "Design System", value: "Design System" },
          { title: "Collaboration", value: "Collaboration" },
          { title: "Security", value: "Security" },
          { title: "Work Culture", value: "Work Culture" },
        ],
        layout: "dropdown",
      },
    },
    {
      name: "minuteRead",
      title: "Minutes of Read",
      type: "number",
    },
    {
      name: "dateOfPost",
      title: "Posted At",
      type: "date",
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
      name: "featuredImage",
      title: "Featured Image",
      type: "image",
      options: {
        hotspot: true,
      },
      fields: [
        {
          name: "alt",
          title: "Alternative Text",
          type: "string",
          validation: (rule) => rule.required(),
        },
        {
          name: "caption",
          title: "Caption",
          type: "string",
        },
      ],
    },
    {
      name: "overview",
      title: "Overview",
      type: "array",
      of: [
        {
          name: "overviewItem",
          title: "Overview Item",
          type: "document",
          fields: [
            {
              name: "overviewItemTitle",
              title: "Overview Item Title",
              type: "string",
            },
            {
              name: "overviewItemContent",
              title: "Overview Item Content",
              type: "text",
            },
          ],
        },
      ],
    },
    {
      name: "mainContent",
      title: "Main Content",
      type: "array",
      of: [
        {
          name: "mainContentItem",
          title: "Main Content Item",
          type: "document",
          fields: [
            {
              name: "mainContentItemTitle",
              title: "Main Content Item Title",
              type: "string",
            },
            {
              name: "mainContentItemDetail",
              title: "Main Item Content Detail",
              type: "text",
            },
            {
              name: "mainContentItemImage",
              title: "Main Content Item Image",
              type: "image",
              options: {
                hotspot: true,
              },
              fields: [
                {
                  name: "alt",
                  title: "Alternative Text",
                  type: "string",
                  validation: (rule) => rule.required(),
                },
                {
                  name: "caption",
                  title: "Caption",
                  type: "string",
                },
              ],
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
