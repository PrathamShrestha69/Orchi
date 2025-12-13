import React, { useState } from "react";
import { FaArrowUpLong } from "react-icons/fa6";

const About = () => {
  const [isActive, setIsActive] = useState(false);
  const hover = () => {
    setIsActive(true);
  };
  const hoverOut = () => {
    setIsActive(false);
  };
  return (
    <div id="about" className="w-full  py-15 bg-[#CDEA68] rounded-t-2xl text-black">
      <h1 className='font-["Neue_Montreal"]  text-2xl lg:text-6xl px-3 lg:px-15 lg:py-10'>
        We craft category-defining presentations, brand identities, and digital
        experiences that{" "}
        <span className="underline">drive funding, sales,</span> and{" "}
        <span className="underline">market leadership.</span>
      </h1>
      <div className="border-t-[1px] w-full border-[#a5bb55] lg:flex lg:flex-row items-start lg:gap-96 p-10 font-normal gap-10">
        <p className="text-start">What you can expect:</p>
        <div className="flex-col grid grid-rows-3 gap-15">
          <p className="w-56">
            We don't just make slides. We shape strategy, storytelling, design
            scalable brand systems, and build presentations that make people
            say: "I want in!"
          </p>
          <p className="w-56">
            Our clients make the world go round from deep tech, aerospace and
            robotics to music festivals and Michelin-starred restaurants.
          </p>
          <p className="w-56">
            Since 2019, we've been the go-to partner for Yahoo, Medallia, Uber,
            Lexus, Salience Labs, Trawa and AllThingsGo.
          </p>
        </div>
      </div>
      <div className="border-t-[1px] w-full border-[#a5bb55] lg:flex gap-5 lg:gap-5 pt-10 lg:mt-20 px-10">
        <div className="lg:w-1/2 ">
          <h1 className="lg:text-7xl text-5xl">Our Approach</h1>
          <button
            onMouseEnter={hover}
            onMouseLeave={hoverOut}
            className="py-5 px-10 lg:px-6 lg:py-4 bg-zinc-700 rounded-full text-white mt-10 flex gap-6 items-center uppercase hover:bg-black transition-colors translate-y-10 "
          >
            Read More
            <div
              className={`${
                isActive
                  ? "scale-200 transition-transform transform-stroke "
                  : "w-2 h-2"
              }  bg-zinc-100 rounded-full items-center justify-center transition-transform transform-flat`}
            >
              {isActive ? (
                <FaArrowUpLong className="rotate-45 text-black p-1" />
              ) : (
                <span></span>
              )}
            </div>
          </button>
        </div>
        <div
          className={`${
            isActive
              ? "scale-105 transition-transform transform-flat"
              : "sclae-none transition-transform transform-flat"
          } lg:w-1/2 h-[60vh] bg-green-600 rounded-2xl mt-20 lg:mt-0`}
        ></div>
      </div>
    </div>
  );
};

export default About;
