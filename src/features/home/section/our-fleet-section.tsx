"use client";
import Link from "next/link";
import { fleetData } from "@/lib/our-fleet-data";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";

export const OurFleetSection = () => {
  const maxIndex = Math.max(fleetData?.slice(0, 8).length - 1);
  const ourFleetRef = useRef<HTMLDivElement>(null);
  const [scrollIndex, setScrollIndex] = useState(0);
  const cardWidth = 320;

  const handleNext = () => {
    if (scrollIndex < maxIndex) {
      const newIndex = scrollIndex + 1;
      setScrollIndex(newIndex);
      ourFleetRef.current?.scrollTo({
        left: newIndex * cardWidth,
        behavior: "smooth",
      });
    }
  };

  const handlePrev = () => {
    if (scrollIndex > 0) {
      const newIndex = scrollIndex - 1;
      setScrollIndex(newIndex);
      ourFleetRef.current?.scrollTo({
        left: newIndex * cardWidth,
        behavior: "smooth",
      });
    }
  };

  // Sync scrollIndex with actual scroll
  useEffect(() => {
    const container = ourFleetRef.current;
    const onScroll = () => {
      const index = Math.round((container?.scrollLeft || 0) / cardWidth);
      setScrollIndex(index);
    };
    container?.addEventListener("scroll", onScroll);
    return () => container?.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="mt-20 lg:max-w-7xl mx-auto xl:px-0 px-5">
      <div className="flex items-center justify-between space-x-10">
        <h1 className="lg:text-3xl text-2xl font-medium">Our Fleet</h1>
        <div className="flex items-center space-x-2">
          <button
            onClick={handlePrev}
            disabled={scrollIndex <= 0}
            className={`${
              scrollIndex <= 0
                ? "bg-gray-200 text-gray-500"
                : "bg-gray-200 text-gray-500 hover:bg-red-600 hover:text-white"
            } rounded-full lg:p-2.5 p-2 text-2xl transition-all duration-300`}
          >
            <ChevronLeft />
          </button>
          <button
            onClick={handleNext}
            disabled={scrollIndex === maxIndex}
            className={`${
              scrollIndex === maxIndex
                ? "bg-gray-100 text-gray-300"
                : "bg-red-500 text-white hover:bg-red-600"
            } rounded-full lg:p-2.5 p-2 text-2xl transition-all duration-300`}
          >
            <ChevronRight />
          </button>
        </div>
      </div>
      <div
        ref={ourFleetRef}
        className="flex space-x-4 overflow-x-auto no-scrollbar xl:h-[25vw] mt-10"
      >
        {fleetData?.slice(0, 8).map((list, idx) => (
          <div key={idx} className="min-w-[300px] rounded-md">
            <div>
              <div className="relative w-[100%] h-72 rounded-md overflow-hidden">
                <Image
                  width={100}
                  height={100}
                  src={`/images/${list.images}`}
                  className="w-full h-full object-cover object-center"
                  alt="bg"
                />
                <p className="absolute inset-x-0 top-5 left-5 text-lg">
                  {list.name}
                </p>
                <Link prefetch={true} href={"/our-fleet"}>
                  <span
                    className="bg-white rounded-full p-2.5 absolute
                  bottom-5 cursor-pointer right-5 hover:bg-red-600 hover:text-white
                  text-black transition-all duration-300"
                  >
                    <ArrowRight
                      width={24}
                      height={24}
                      strokeWidth={1.75}
                      className="-rotate-45"
                    />
                  </span>
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
