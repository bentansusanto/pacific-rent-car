import Link from "next/link";
import { handleRentNow } from "@/config/send-message";
import { serviceData } from "@/lib/our-service-data";
import { Button } from "@/components/ui/button";
import Image from "next/image";

export const OurServiceSection = () => {
  return (
    <div className="xl:mt-0 mt-20 lg:max-w-7xl xl:px-0 mx-auto px-5">
      <div className="flex items-center justify-between space-x-3">
        <h1 className="lg:text-3xl text-2xl font-medium">Our Services</h1>
        <Link
          prefetch={true}
          href={"/services"}
          className="text-red-500 font-medium"
        >
          Show more
        </Link>
      </div>
      {/* list services */}
      <div className="flex space-x-4 overflow-x-auto no-scrollbar xl:h-auto mt-10">
        {serviceData.slice(0, 5).map((list, idx) => (
          <div
            key={idx}
            className="min-w-[300px] h-auto py-5 rounded-md bg-black/70"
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
