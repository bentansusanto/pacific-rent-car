"use client";
import { CTASection } from "../home/section/ctasection";
import React from "react";
import { AboutSection } from "./about-section";
import { DescriptionSection } from "./description-section";
import { WhyChooseUs } from "../home/section/why-choose-us";
import { ClientSection } from "./client-section";

export const AboutPage = () => {
  return (
    <div>
      <AboutSection />
      <DescriptionSection />
      <WhyChooseUs />
      <ClientSection />
      <CTASection />
    </div>
  );
};
