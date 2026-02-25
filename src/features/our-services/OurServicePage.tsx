"use client";
import { CTASection } from "../home/section/ctasection";
import { ServiceSection } from "./service-section";
import { ListServices } from "./list-services";

export const OurServicePage = () => {
  return (
    <div>
      <ServiceSection />
      <ListServices />
      <CTASection />
    </div>
  );
};
