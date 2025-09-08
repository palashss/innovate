import React, { useState } from "react";
import logu from "../assets/ami.png"
import { FaBars } from "react-icons/fa";
import { RxCross2 } from "react-icons/rx";

function Navbar() {
  const [show, setShow] = useState(false);

  const handlebar = () => {
    setShow(!show);
  };

  return (
    <nav className="bg-[] lg:py-4 px-3 absolute w-full top-0 z-50">
      <div className="max-w-[1320px] mx-auto">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <div className="lg:w-[20%]">
            <img src={logu} alt=""  />
          </div>

          {/* Menu Items */}
          <div
            className={`lg:static duration-300 ease-in-out lg:flex lg:justify-center lg:bg-transparent w-[30%] rounded-[10px] ${
              show
                ? "bg-[#081f41b9] absolute top-[61px] left-[50%] translate-x-[-50%] w-[90%] z-50"
                : "absolute top-[61px] left-[100%] w-full"
            }`}
          >
            <ul className="flex py-3 flex-col lg:py-0 lg:flex-row items-center lg:gap-10 gap-3 text-center">
              {["Home", "About", "Service", "Portfolio", "Price", "Blog"].map(
                (item, index) => (
                  <li key={index}>
                    <a
                      className="text-white font-sans font-semibold text-[18px] flex items-center gap-1 hover:text-[#aac5eed5]"
                      href="#"
                    >
                      {item} 
                    </a>
                  </li>
                )
              )}
              <button className="py-[7px] px-[16px] block lg:hidden border border-white mt-2 mb-3 sm:mb-4 lg:mb-0 duration-200 text-white rounded-[18px] hover:bg-[#2675dd] ">
                Contact Us
              </button>
            </ul>
          </div>

          {/* Contact Button (Desktop) */}
          <div className="w-[19%] text-right">
            <button className="py-[14px] px-[28px] hidden lg:block border border-white duration-200 text-white rounded-[18px] ">
              Contact Us
            </button>
          </div>

          {/* Mobile Menu Icon */}
          <div
            className="text-[32px] text-white lg:hidden cursor-pointer"
            onClick={handlebar}
          >
            {show ? <RxCross2 /> : <FaBars />}
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;