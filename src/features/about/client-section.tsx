import { logoClient } from "@/lib/client-data";
import Image from "next/image";
import React from "react";

export const ClientSection = () => {
  return (
    <div className="bg-white h-full lg:mt-40 mt-20 xl:px-40 xl:py-20 lg:px-5 mx-auto px-5 py-10">
      <h1
        className="lg:text-3xl text-black text-2xl max-w-lg font-semibold text-center mx-auto"
        style={{ lineHeight: "130%" }}
      >
        Our Loyal Clients
      </h1>
      <div className="grid xl:grid-cols-7 lg:grid-cols-5 md:grid-cols-4 grid-cols-2 mt-10 justify-items-center mx-auto  items-center gap-5">
        {logoClient.slice(0, 7).map((list, idx) => (
          <Image
            width={500}
            height={100}
            key={idx}
            src={`/images/${list}`}
            alt="logo-section-1"
            className="md:w-full w-[80%] bg-cover"
          />
        ))}
      </div>
      <div className="grid xl:grid-cols-7 lg:grid-cols-5 md:grid-cols-4 grid-cols-2 mt-10 justify-items-center mx-auto  items-center gap-5">
        {logoClient.slice(7, 14).map((list, idx) => (
          <Image
            width={100}
            height={100}
            key={idx}
            src={`/images/${list}`}
            alt="logo-section-1"
            className="md:w-full w-[80%] bg-cover"
          />
        ))}
      </div>
      <div className="grid xl:grid-cols-7 lg:grid-cols-5 md:grid-cols-4 grid-cols-2 mt-10 justify-items-center mx-auto  items-center gap-5">
        {logoClient.slice(14, 26).map((list, idx) => (
          <Image
            width={100}
            height={100}
            key={idx}
            src={`/images/${list}`}
            alt="logo-section-1"
            className="md:w-full w-[80%] bg-cover"
          />
        ))}
      </div>
    </div>
  );
};
