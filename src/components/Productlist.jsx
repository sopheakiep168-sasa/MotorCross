import React from "react";
import Motor from "../pages/Motor";
import Data from "../Data/Data"
import { Outlet } from "react-router";


function ProductList(id,image,price,title) {
  return (
    <>
    <h1 className="text-center text-6xl font-bold mt-10">For Enduro</h1>
    <div className="flex flex-wrap justify-around gap-4 mt-20 mb-20">
      {Data.map((pro) => (
        <Motor
          // key={pro.id}
          id={pro.id}
          image={pro.image}
          title={pro.title}
          price={pro.price}
        />
      ))}
    </div>
    <Outlet/>
    </>
  );
}

export default ProductList;