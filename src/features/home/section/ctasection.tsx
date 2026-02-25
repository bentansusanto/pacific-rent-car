import { handleChatWithAdmin } from "@/config/send-message";
import { MessageCircleMore } from "lucide-react";
import React from "react";
import { Button } from "@/components/ui/button";
import Image from "next/image";

export const CTASection = () => {
  return (
    <div className="lg:mt-40 mt-20 lg:max-w-7xl lg:px-5 mx-auto px-5">
      <div className="relative">
        <Image
          width={100}
          height={100}
          src="/images/bg-cta-section.jpg"
          alt="bg-cta-section"
          className="md:h-full w-full h-52 object-cover object-center"
        />
        <div className="absolute flex justify-center mx-auto inset-0 items-center">
          <div className="space-y-3 text-center">
            <h1 className="lg:text-3xl font-medium text-2xl">
              Ready to Start Your Journey?
            </h1>
            <p className="text-gray-400 text-sm pb-3">
              Rent a car now and enjoy the best driving experience!
            </p>
            <Button
              onClick={handleChatWithAdmin}
              className="flex mx-auto py-3 bg-red-500 hover:bg-red-600"
            >
              <MessageCircleMore width={20} height={20} className="me-2" />
              Contact Now
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
