"use client";
import { CTASection } from "./section/ctasection";
import Herosection from "./section/herosection";
import { OurFleetSection } from "./section/our-fleet-section";
import { OurServiceSection } from "./section/our-service";
import { WhyChooseUs } from "./section/why-choose-us";

export const Homepage = () => {
  return (
    <div className="-mt-24">
      <Herosection />
      <OurFleetSection />
      <OurServiceSection />
      <WhyChooseUs />
      <CTASection />
    </div>
  );
};
