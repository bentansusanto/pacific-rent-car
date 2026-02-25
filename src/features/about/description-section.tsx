import { transpasificDescribe } from "@/lib/about-data";
import Image from "next/image";
import React from "react";

export const DescriptionSection = () => {
  return (
    <div className="mt-20 lg:max-w-7xl xl:px-0 mx-auto px-5">
      <div
        className="flex md:flex-row flex-col items-start md:justify-between
        md:space-x-20 md:space-y-0 space-y-5 space-x-0 w-full"
      >
        <h1 className="md:text-4xl text-2xl font-medium">
          {transpasificDescribe.heading}
        </h1>
        <div className="space-y-2 max-w-lg">
          {transpasificDescribe.description.map((list, idx) => (
            <p key={idx} className="text-sm text-gray-400">
              {list}
            </p>
          ))}
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-10">
        {transpasificDescribe.images.map((list, idx) => (
          <Image
            width={100}
            height={100}
            key={idx}
            src={`/images/${list}`}
            alt={list}
            className="h-auto w-full"
          />
        ))}
      </div>
    </div>
  );
};
