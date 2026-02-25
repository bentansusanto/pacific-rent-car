"use client";
import { serviceData, serviceType } from "@/lib/our-service-data";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { handleRentNow } from "@/config/send-message";
import Image from "next/image";

export const ListServices = () => {
  const [selectedService, setSelectedService] = useState<string | null>(null);
  const filterServices = selectedService
    ? serviceData.filter((service) => service.type_service === selectedService)
    : serviceData;

  const handleSelectServices = (selectType: string) => {
    setSelectedService(selectedService === selectType ? null : selectType);
  };

  return (
    <div className="mt-20 lg:max-w-7xl xl:px-0 mx-auto px-5">
      <div className="flex items-center gap-5 justify-center">
        {serviceType.map((list, idx) => (
          <p
            key={idx}
            onClick={() => handleSelectServices(list)}
            className={`${selectedService === list ? "border-red-500 text-red-500" : "border-gray-400 text-gray-400"}
              cursor-pointer border py-2.5 px-5 rounded-md`}
          >
            {list}
          </p>
        ))}
      </div>
      <div className="grid xl:grid-cols-4 lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-5 mt-5">
        {filterServices.map((list, idx) => (
          <div
            key={idx}
            className="min-w-[300px] h-auto py-5 rounded-md border border-gray-900 bg-black/30"
          >
            <div className="space-y-5">
              <p className="font-medium px-5">{list.name_service}</p>
              <Image
                width={100}
                height={100}
                src={`/images/${list.image}`}
                alt={"list image"}
                className="w-full"
              />
              <p className="font-medium text-sm text-gray-500 px-3">
                Area service :{" "}
                <span className="font-normal">
                  {list.area_service.map((area) => area).join(", ")}
                </span>
              </p>
              <p className="font-medium text-gray-500 text-sm px-3">
                *Prices vary by area.
              </p>
              <div className="flex items-center justify-between px-3">
                <p className="font-medium text-[18px] text-red-500">
                  ${list.price}{" "}
                  <span className="text-xs text-gray-500">Start from</span>
                </p>
                <Button
                  onClick={() => handleRentNow(list)}
                  className="border-red-500 text-red-500 border hover:bg-red-600 hover:text-white py-2.5"
                >
                  Rent Now
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
