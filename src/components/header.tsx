"use client";
import { Mobile } from "@/config/media-query";
import { handleChatWithAdmin } from "@/config/send-message";
import { navData } from "@/lib/navfoot";
import { Instagram, Menu } from "lucide-react";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import Image from "next/image";
import { useState } from "react";

const Navbar = () => {
  const { isMobile } = Mobile();
  const [active, setActive] = useState<string | null>("/");
  const [open, setOpen] = useState(false);
  const toggleMenu = () => {
    setOpen(!open);
  };
  const handleActive = (href: string) => {
    setActive(href);
  };
  return (
    <div
      className="flex items-center justify-between xl:max-w-4xl mx-auto lg:max-w-4xl max-w-full
                p-4 z-10 backdrop-blur-md sticky top-0"
    >
      <div className="flex flex-row justify-between items-center space-x-8">
        <Image
          width={100}
          height={100}
          src="/images/logo-trans-pasific-rentcar-white.png"
          alt="logo"
          className="w-28"
        />
        <ul
          className={`flex items-center space-x-6 ${isMobile ? "hidden" : "block"}`}
        >
          {navData.map((item, idx) => (
            <li key={idx} onClick={() => handleActive(item.href)}>
              <Link
                className={`${active === item.href ? "text-red-600" : "text-gray-400"}
                                      hover:text-red-600 font-medium text-sm cursor-pointer`}
                prefetch={true}
                href={item.href}
              >
                {item.name}
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <div className="flex items-center space-x-5">
        <Instagram
          width={20}
          height={20}
          className="block text-gray-400 hover:text-red-600"
        />
        <Button
          onClick={handleChatWithAdmin}
          className="hidden md:block bg-red-600 text-white hover:bg-red-700"
        >
          Contact Us
        </Button>
        <Menu onClick={toggleMenu} className="md:hidden block" />
      </div>
      {isMobile && open && (
        <ul
          className={`${open ? "top-16 h-52" : "opacity-0 h-0 top-0 pointer-events-none"}
            grid-cols-1 left-0 transition-all duration-300 grid gap-5 absolute w-full bg-black/90 p-5`}
        >
          {navData.map((item, idx) => (
            <li key={idx} onClick={() => handleActive(item.href)}>
              <Link
                className={`${active === item.href ? "text-red-600" : "text-gray-400"}
                                          hover:text-red-600 font-medium text-sm cursor-pointer`}
                prefetch={true}
                href={item.href}
              >
                {item.name}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Navbar;
