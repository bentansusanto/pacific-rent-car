"use client";
import { CTASection } from "../home/section/ctasection";
import React from "react";
import { FleetSection } from "./fleet-section";
import { ListFleet } from "./list-fleet";

export const OurFleetPage = () => {
  return (
    <div>
      <FleetSection />
      <ListFleet />
      <CTASection />
    </div>
  );
};
