import { SchemaTypeDefinition } from "sanity";

export const imageBucketSchema: SchemaTypeDefinition = {
  name: "imageBucket",
  title: "Image Bucket",
  type: "document",
  fields: [
    {
      name: "images",
      title: "Images",
      type: "array",
      of: [{ type: "image" }],
    },
  ],
};
