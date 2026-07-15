import React from "react";
import { Link } from "react-router";
// import Motor from "./Motor";
import ProductList from "../components/Productlist";
import { ImGift } from "react-icons/im";

function About() {
  const picture = [
    "src/assets/home/about.png"
  ]
  return (
    <div className="max-w-5xl mx-auto px-4 py-16">
      {/* Hero */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-extrabold text-gray-800">
          About <span className="text-red-500">TheCambo MotorCross</span>
        </h1>
        <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
          Cambodia's go-to spot for renting and booking top motocross bikes.
          Built by riders, for riders.
        </p>
      </div>

      {/* Story */}
      <div className="grid md:grid-cols-2 gap-10 items-center mb-16">
        <div>
          <h2 className="text-2xl font-bold text-gray-800 mb-3">Our Story</h2>
          <p className="text-gray-600 leading-relaxed">
            TheCambo MotorCross started with a simple idea: make it easy for
            riders in Cambodia to find, compare, and book quality dirt bikes
            without the hassle. From weekend trail rides to serious motocross
            practice, we connect riders with well-maintained bikes like the
            Honda CRF450R, KTM 450 SX-F, and more.
          </p>
        </div>
        <div className="bg-gray-100 rounded-xl h-64 flex items-center justify-center shadow-inner">
          <img src="/home/about.png" alt="" className="w-full h-full object-cover rounded-xl" />
        </div>
      </div>

      {/* Values */}
      <div className="grid sm:grid-cols-3 gap-6 mb-16">
        {[
          { title: "Trusted Bikes", desc: "Every bike is checked and maintained before it's listed." },
          { title: "Easy Booking", desc: "Book in a few clicks — no long forms, no waiting." },
          { title: "Local & Reliable", desc: "Built for Cambodian riders, with local support." },
        ].map((item, i) => (
          <div
            key={i}
            className="p-6 rounded-xl shadow-[0px_0px_6px_gray] hover:shadow-[0px_0px_10px_red] transition-all duration-300"
          >
            <h3 className="font-bold text-gray-800 mb-2">{item.title}</h3>
            <p className="text-gray-600 text-sm">{item.desc}</p>
          </div>
        ))}
      </div>

      {/* CTA */}
      <div className="text-center">
        <p className="text-gray-700 mb-4">Ready to hit the track?</p>
        <Link to = "/product">
        <button className="bg-red-500 hover:bg-red-800 text-white font-medium px-8 py-3 rounded transition-colors">
          Browse Bikes
        </button>
        </Link>   
      </div>
    </div>
  );
}

export default About;
