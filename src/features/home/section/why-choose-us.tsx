"use client";
import { whyChooseUsData } from "@/lib/why-choose-us-data";
import Image from "next/image";
import React, { useState } from "react";

export const WhyChooseUs = () => {
  const [visible, setVisible] = useState(6);
  const handleShowMore = () => {
    setVisible(whyChooseUsData.list_data.length);
  };
  return (
    <div className="lg:mt-40 mt-20 lg:max-w-7xl lg:px-5 mx-auto px-5">
      <div
        className="grid lg:grid-cols-2 grid-cols-1 items-center
        xl:space-x-20 lg:space-x-10 space-x-0 lg:space-y-0 space-y-10"
      >
        <div className="h-[500px]">
          <Image
            width={100}
            height={100}
            src="/images/bg-why-choose-us.jpg"
            alt="bg-why-choose-us"
            className="w-full h-full object-cover object-center"
          />
        </div>
        <div className="space-y-5">
          <h1
            className="lg:text-4xl text-2xl font-medium"
            style={{ lineHeight: "150%" }}
          >
            {whyChooseUsData.heading}
          </h1>
          <div className="grid md:grid-cols-2 grid-cols-1 gap-10">
            {whyChooseUsData.list_data.slice(0, visible).map((item, idx) => (
              <div key={idx} className="space-x-4 flex items-center">
                <span className="bg-red-500/25 text-red-400 p-3 rounded-md">
                  {idx > 8 ? idx + 1 : `0${idx + 1}`}
                </span>
                <div className="space-y-3">
                  <p className="font-medium">{item.title}</p>
                  <p className="text-gray-600 text-sm">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
          {visible < whyChooseUsData.list_data.length && (
            <div className="flex justify-center mt-4">
              <button
                onClick={handleShowMore}
                className="text-red-500 font-medium"
              >
                Show more
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
