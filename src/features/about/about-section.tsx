import Image from "next/image";
import React from "react";

export const AboutSection = () => {
  return (
    <div className="relative -mt-20">
      <Image
        width={100}
        height={100}
        src="/images/bg-page-about.jpg"
        alt="our-fleet"
        className="object-cover object-center md:h-full h-72 w-full"
      />
      <div className="absolute w-full inset-0 flex items-center justify-center mx-auto md:mt-0 mt-10">
        <h1
          className="lg:text-5xl text-2xl font-semibold md:max-w-3xl max-w-md text-center mx-auto"
          style={{ lineHeight: "130%" }}
        >
          Enjoy The Best Travel Experience With High Quality Vehicles
        </h1>
      </div>
    </div>
  );
};
