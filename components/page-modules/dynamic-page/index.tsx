import Footer from "@/components/layouts/footer";
import Navbar from "@/components/layouts/navbar";
import Hero from "./hero";
import ImpactStrip from "./impact-strip";
import SelectedExperience from "./selected-experience";
import SelectedCaseStudies from "./selected-case-studies";
import AIAssistant from "./ai-assistant";
import { PAGE_QUERY_RESULT } from "@/sanity/lib/sanity.types";
import { ComponentType } from "react";
import PageHeading from "./page-heading";
import DetailExperience from "./detail-experience";

export default function DynamicPage({
  components,
}: NonNullable<PAGE_QUERY_RESULT>) {
  if (!components) {
    return null;
  }

  return (
    <div className="flex w-full flex-col">
      {components.map((component) => {
        const componentType = component._type;
        const componentMap: Record<string, ComponentType> = {
          heroContent: Hero as ComponentType,
          impactStrip: ImpactStrip as ComponentType,
          selectedExperience: SelectedExperience as ComponentType,
          pageHeading: PageHeading as ComponentType,
          detailExperience: DetailExperience as ComponentType,
          selectedCaseStudy: SelectedCaseStudies as ComponentType,
        };

        const DynamicComponent = componentMap[componentType];

        if (DynamicComponent) {
          return <DynamicComponent {...component} key={component._id} />;
        } else {
          return null;
        }
      })}
    </div>
  );
}
