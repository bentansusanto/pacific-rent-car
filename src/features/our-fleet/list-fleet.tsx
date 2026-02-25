import { fleetData } from "@/lib/our-fleet-data";
import { ChevronDownIcon } from "lucide-react";
import { useState } from "react";

export const ListFleet = () => {
  const [selectFleet, setSelectFleet] = useState<number | null>(0);
  const handleSelectFleet = (idx: number) => {
    setSelectFleet(selectFleet === idx ? null : idx);
  };
  return (
    <div className="mt-20 lg:max-w-7xl xl:px-0 mx-auto px-5">
      <h1
        className="lg:text-3xl text-2xl max-w-lg font-semibold text-center mx-auto"
        style={{ lineHeight: "130%" }}
      >
        The Best Transportation Solutions for You
      </h1>
      <div className="mt-14 flex flex-col space-y-4">
        {fleetData.map((list, idx) => (
          <div
            key={idx}
            onClick={() => handleSelectFleet(idx)}
            className="bg-gray-900 p-5 rounded-md"
          >
            <div className="flex items-center justify-between space-x-20">
              <h4 className="font-medium text-xl">
                0{idx + 1}. <span>{list.name}</span>
              </h4>
              <span className="bg-gray-700 text-gray-200 rounded-full md:p-2.5 p-2">
                <ChevronDownIcon width={24} height={24} />
              </span>
            </div>
            <p
              className={`transition-all duration-300 ease-in-out overflow-hidden text-gray-400 ${
                selectFleet === idx
                  ? "max-h-[500px] my-5 opacity-100"
                  : "max-h-0 opacity-0"
              }`}
            >
              {list.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};
