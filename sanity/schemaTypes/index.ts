import { type SchemaTypeDefinition } from "sanity";
import { heroContentSchema } from "./hero-content-schema";
import { ctaSchema } from "./cta-schema";
import { impactStripSchema } from "./impact-strip-schema";
import { experienceSchema } from "./experience-schema";
import { selectedExperienceSchema } from "./selected-experience-schema";
import { pageSchema } from "./page-schema";
import { pageHeadingSchema } from "./page-heading-schema";
import { detailExperienceSchema } from "./detail-experience-schema";
import { caseStudySchema } from "./case-study-schema";
import { selectedCaseStudySchema } from "./selected-case-study-schema";
import { imageBucketSchema } from "./image-bucket-schema";
import { expertiseSchema } from "./expertise-schema";
import { selectedExpertiseSchema } from "./selected-expertise-schema";

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [
    heroContentSchema,
    ctaSchema,
    impactStripSchema,
    experienceSchema,
    selectedExperienceSchema,
    selectedCaseStudySchema,
    selectedExpertiseSchema,
    detailExperienceSchema,
    pageSchema,
    pageHeadingSchema,
    caseStudySchema,
    imageBucketSchema,
    expertiseSchema,
  ],
};
