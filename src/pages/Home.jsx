import React, { useEffect, useState } from "react";
import { NavLink } from "react-router";
import ProductList from "../components/Productlist";


const images = [
  "/home/image copy 8.png",
  "/home/image copy 7.png",
  "/home/image1.png",
];
function Home() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 3000);

    return () => clearInterval(timer);
  }, []);

  return (
    <>
      <div className="flex justify-around bg-neutral-200">
        <div className=" items-center mt-30">
          <h1 className="text-4xl font-bold text-center mt-10">
            Welcome to CamboMotorCross
          </h1>
          <p className="text-center text-gray-500 mt-2">
            Your ultimate motocross destination
          </p>
        </div>
        <div className="relative w-2xl h-100 overflow-hidden rounded-xl ">
          {images.map((img, index) => (
            <img
              key={index}
              src={img}
              alt={`slide-${index}`}
              className={`absolute top-0 left-0 w-full h-full object-contain transition-all duration-500 ${
                index === current ? "opacity-100" : "opacity-0"
              }`}
            />
          ))}
        </div>
      </div>
        <h1 className="text-4xl font-bold text-center mt-20">
          Rent your favorite BIKE and enjoy the RIDE
        </h1>
        <ProductList/>
      <div className=" mt-30 bg-neutral-300">
        <h1 className="text-3xl font-bold mt-20 text-center">
          DIRT BIKE ADVENTURE TOURING!
        </h1>
        <div className="w-3xl text-center ml-89">
          <p>
            We offer an exhilarating adventure through Cambodia’s most stunning
            landscapes. Riders navigate rugged trails, dense jungles, and remote
            villages, experiencing the country’s rich cultural heritage and
            breathtaking natural beauty. The tour typically includes visits to
            ancient temples like Angkor Wat, serene rivers, and scenic rice
            paddies. Along the way, participants interact with friendly locals
            and sample authentic Cambodian cuisine. Our dirt bike tour is
            perfect for thrill-seekers and nature enthusiasts looking to explore
            Cambodia’s hidden gems off the beaten path.
          </p>
        </div>
      </div>
      <div className="flex justify-around bg-neutral-200">
        <div className="flex w-3xl h-150 mt-10 gap-10">
          <div className=" w-[50%] shadow-[0px_0px_4px_gray] mb-2">
            <img src="/home/image9.png" alt="" />
            <h1 className="text-2xl font-black pl-2">Battambang - Siem Reap</h1>
            <h3 className="font-bold pl-2">
              Duration: 3days | Daily ride: 130KM
            </h3>
            <p className="pl-3">
              Ride through Cambodia’s rugged countryside, navigating dirt
              trails, muddy paths, and hidden jungle tracks. Explore remote
              villages, lush rubber plantations, and the sacred Kulen Plateau,
              home to stunning waterfalls and rich history. Discover the Banteay
              Ampel Temple, an Angkor-era gem hidden in the jungle, and
              experience the raw beauty of Cambodia’s off-the-beaten-path
              landscapes. Perfect for adventure seekers, this tour combines
              rides with cultural exploration, making it an unforgettable
              journey!
            </p>
            <div className="bg-black text-white w-[40%] text-center">Price From: 450$</div>
          </div>
          <div className=" w-[50%] shadow-[0px_0px_4px_gray] mb-2">
            <img src="/home/image10.png" alt="" />
            <h1 className="text-2xl font-black pl-2">
              Northern Cambodia Expedition
            </h1>
            <h3 className="font-bold pl-2">
              Duration: 10days | Daily ride: 200KM
            </h3>
            <p className="pl-3">
              Leave the tarmac behind and dive headfirst into the untamed heart
              of Cambodia on this epic dirt bike adventure. This is not just a
              tour; it’s a full-throttle expedition from the ancient wonders of
              Angkor to the wild, remote frontiers of the east. This journey is crafted for riders who crave more than
              just a holiday—it’s for those who seek genuine exploration,
              challenge, and memories that will last a lifetime.
            </p>
            <div className="bg-black text-white w-[40%] text-center mt-4">Price From: 2199$</div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Home;
