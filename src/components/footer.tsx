import { handleChatWithAdmin } from "@/config/send-message";
import { navData } from "@/lib/navfoot";
import { MessageCircleMore } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export const Footer = () => {
  const date = new Date().getFullYear();
  return (
    <div className="mt-10 lg:max-w-7xl py-10 lg:px-5 mx-auto px-5">
      <div className="flex md:flex-row flex-col md:items-center md:justify-between items-start md:space-x-20 space-x-0 space-y-5 md:space-y-0">
        <Image
          width={100}
          height={100}
          src="/images/logo-trans-pasific-rentcar-white.png"
          alt="logo-trans-pasific-rentcar-white"
          className="w-32"
        />
        <ul className="flex space-x-5">
          {navData.map((item, idx) => (
            <li key={idx} className="text-gray-400 hover:text-red-500 text-sm">
              <Link prefetch={true} href={item.href}>
                {item.name}
              </Link>
            </li>
          ))}
        </ul>
        <footer className="text-gray-400 text-xs">
          ©{date}, Trans Pacific Rent Car, All Rights Reserved
        </footer>
      </div>
      <span
        onClick={handleChatWithAdmin}
        className="bg-red-500 rounded-full cursor-pointer p-3 fixed lg:right-20 right-5 bottom-24 lg:bottom-10"
      >
        <MessageCircleMore width={32} height={32} />
      </span>
    </div>
  );
};
