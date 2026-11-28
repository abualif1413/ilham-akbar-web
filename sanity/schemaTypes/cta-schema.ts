import { SchemaTypeDefinition } from "sanity";

export const ctaSchema: SchemaTypeDefinition = {
  name: "cta",
  title: "CTA",
  type: "document",
  fields: [
    {
      name: "heroCtaLabel",
      title: "Hero CTA label",
      type: "string",
    },
    {
      name: "heroCtaUrl",
      title: "Hero CTA URL",
      type: 'url',
        validation: (Rule) =>
          Rule.uri({
            scheme: ['http', 'https'],
            allowRelative: true,
          }),
    },
    {
      name: "heroCtaType",
      title: "Hero CTA Type",
      type: "string",
      options: {
        list: [
          { title: 'Primary', value: 'primary' },
          { title: 'Secondary', value: 'secondary' },
        ],
        layout: 'radio',
        direction: 'horizontal',
      },
      initialValue: 'primary',
    },
  ],
};
