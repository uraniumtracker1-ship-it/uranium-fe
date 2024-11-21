import React from "react";
import logo from "../assets/logodark.png";
import { MdEmail } from "react-icons/md";

const Footer2 = () => {
  return (
    <div className="bg-green text-white w-full py-8 pb-10">
      <div className="container flex flex-col justify-center items-center mx-auto text-center px-3 space-y-4">
        {/* Logo and Title */}
        <div className="w-full flex justify-center items-center -mb-2">
          <img
            className="w-28 h-auto md:w-36 lg:w-40 xl:w-44" // Adjusting size for different screens
            src={logo}
            alt="Logo"
          />
        </div>

        {/* Contact Email */}
        <div className="flex flex-wrap justify-center items-center space-x-2 text-sm md:text-base">
          <MdEmail className="text-lg md:text-xl" />{" "}
          {/* Icon size adjusts with screen */}
          <span>info@Uraniumtracker.com</span>
        </div>

        {/* Divider */}
        <div className="w-full md:w-2/3 lg:w-1/2 mx-auto border-t border-white/40 my-4"></div>

        {/* Bottom Links */}
        <div className="text-xs md:text-sm lg:text-base flex flex-wrap justify-center space-x-2">
          <span>© 2024 Uranium Tracker</span>
          <span>|</span>
          <span className="cursor-pointer hover:underline">Privacy Policy</span>
          <span>|</span>
          <span className="cursor-pointer hover:underline">Disclaimer</span>
        </div>
      </div>
    </div>
  );
};

export default Footer2;
