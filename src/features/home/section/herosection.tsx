import Image from "next/image";
import Link from "next/link";

const Herosection = () => {
  return (
    <div className="relative">
      <Image
        width={100}
        height={100}
        src="/images/bg-hero-section.jpg"
        alt="hero-section"
        className="w-full h-[700px] lg:h-[800px] object-center object-cover"
      />
      <div className="absolute lg:top-1/4 top-32 mx-auto flex justify-center inset-x-0 items-center">
        <div className="text-center space-y-5 px-5">
          <h1 className="text-red-500 lg:text-5xl text-3xl font-semibold">
            Easy and Reliable <span className="text-white">Car Rental</span>
          </h1>
          <p className="text-gray-400 pb-5">
            Enjoy the best travel experience with high-quality vehicles at
            competitive prices
          </p>
          <Link
            prefetch={true}
            href={"/services"}
            className="text-red-500 underline"
          >
            See more services
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Herosection;
