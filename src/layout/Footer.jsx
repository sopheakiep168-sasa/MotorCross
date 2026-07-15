import React, { useState } from "react";
import { NavLink } from "react-router";
import { Outlet } from "react-router";
import { FaFacebook } from "react-icons/fa";
import { IoLogoWhatsapp } from "react-icons/io";
import { FaTelegram } from "react-icons/fa6";
import { FaInstagramSquare } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { TbCircleLetterC } from "react-icons/tb";

function Footer() {
  return (
    <>
      <div className="bg-neutral-800 w-full h-full flex justify-around">
        <div className=" w-50 h-50  mt-2">
          <img
            src="/home/ChatGPT Image Jul 12, 2026, 02_23_03 PM.png"
            alt=""
            className="rounded-full"
          />
        </div>
        <div className=" w-90 h-full mt-10">
          <h1 className="text-4xl text-white">Contact Us Now!</h1>
          <div className="flex gap-5 mt-10 items-center ">
          <FaFacebook className="text-white text-xl hover:text-red-500 hover:underline"/>
          <IoLogoWhatsapp className="text-white text-xl hover:text-red-500 hover:underline"/>
          <FaTelegram className="text-white text-xl hover:text-red-500 hover:underline"/>
          <FaInstagramSquare className="text-white text-xl hover:text-red-500 hover:underline"/>
          <MdEmail className="text-white  text-2xl hover:text-red-500 hover:underline"/>
          </div>
          <h1 className="flex items-center mt-12 text-white"><TbCircleLetterC />2026TheCambo MotorCross.We love, We ride.</h1>
        </div>
      </div>
      <Outlet />
    </>
  );
}

export default Footer;
