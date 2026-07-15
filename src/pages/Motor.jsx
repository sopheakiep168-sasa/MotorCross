import React, { useState, useEffect } from "react";
import { NavLink } from "react-router";
import { Outlet } from "react-router";
import { Link } from "react-router";
// import { useState, useEffect } from "react";
import Data from "../Data/Data";

function Motor({ image, title, price, id }) {
  console.log("Motor id:", id);
  return (
    <>
      <div className="h-90 w-[22%] min-w-62 rounded-xl border-gray-400 p-2 shadow-[0px_0px_4px_gray] hover:shadow-[0px_0px_8px_red] hover:-translate-y-4 transition-all duration-300">
        <div className="h-70 rounded p-7">
          <div className="w-full h-40 flex items-center justify-center">
          <img src={image} alt="" />
          </div>
          <h3 className="font-bold">{title}</h3>
          <p>From${price}</p>
          <div className="flex justify-between">
            <Link to={`/productDetail/${id}`}>
          <button
            className="bg-slate-500 hover:bg-slate-600 text-white text-sm font-medium px-6 py-2.5 rounded transiti  on-colors"
          >
            View More
          </button>
            </Link>
          <button className="bg-red-500 hover:bg-red-800 text-white text-sm font-medium px-6 py-2.5 rounded transition-colors">Book Now</button>
          </div>
        </div>
      </div>
    </>
  );
}

export default Motor;
