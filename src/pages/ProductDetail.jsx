import React from "react";
import { AiFillCaretRight } from "react-icons/ai";
import { Link, useParams } from "react-router";
// import { useState, useEffect } from 'react';
import Data from "../Data/Data.js"



function ProductDetail() {
  const params = useParams();
  const product = Data.find((item) => item.id === Number(params.id));
  
  return (
    <>
      <div className="bg-blue-300 w-7xl h-screen mx-auto">
        <div className="bg-gray-400">
          <span className="flex items-center gap-2">
            <Link to="/">Home</Link>
            <AiFillCaretRight />
            <Link to="/product">Product</Link>
            <AiFillCaretRight />
            Detail
          </span>
        </div>
        {/*===== Product detail ==== */}
        <div className="min-h-screen bg-white flex items-center justify-center p-6 ">
          <div className="max-w-4xl w-full grid grid-cols-1 md:grid-cols-2 gap-10 shadow-[0px_0px_4px_gray]">
            {/* Product image */}
            <div className="flex items-center justify-center">
              <img
                className="w-full h-full"
                src={product.image}
                alt=""
              />
            </div>

            {/* Product details */}
            <div className="flex flex-col justify-center">
              {/* <p className="text-sm text-gray-400 uppercase tracking-wide mb-2">
                {products.category}
              </p> */}

              <h1 className="text-2xl md:text-3xl font-semibold text-gray-900 leading-snug mb-3">
                {product.title}
              </h1>

              <p className="text-xl font-bold text-gray-900 mb-6">{product.price}$</p>

              <div className="flex items-center gap-4 mb-6">
                <div className="flex items-center border border-gray-300 rounded overflow-hidden">
                  <button
                    className="px-3 py-2 text-gray-600 hover:bg-gray-100 transition-colors"
                    aria-label="Decrease quantity"
                  >
                    -
                  </button>

                  <button
                    className="px-3 py-2 text-gray-600 hover:bg-gray-100 transition-colors"
                    aria-label="Increase quantity"
                  >
                    +
                  </button>
                </div>

                <button className="bg-red-500 hover:bg-red-800 text-white text-sm font-medium px-6 py-2.5 rounded transition-colors">
                  Book Now 
                </button>
              </div>

              <hr className="border-gray-200 mb-6" />

              <p className="text-gray-500 leading-relaxed">
                {/* fordetail */}
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}


export default ProductDetail;
