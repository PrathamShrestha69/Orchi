import { motion } from "motion/react";
import React from "react";
import { FaArrowUpLong } from "react-icons/fa6";

const LandingPage = () => {
  return (
    <div
      data-scroll
      data-scroll-speed="-0.3"
      className="w-full h-screen bg-zinc-900 pt-1"
    >
      <div className="textstructure mt-40 lg:mt-52 px-5 lg:px-20">
        {["We Create", "Eye Opening", "Presentations"].map((item, index) => {
          return (
            <div key={index} className="masker">
              <div className="w-fit flex items-end lg:overflow-hidden">
                {index === 1 && (
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: 'var(--target-width)' }}
                    transition={{ ease: [0.76, 0, 0.24, 1], duration: 1 }}
                    className="mr-2 lg:mr-5 h-[10vw] [--target-width:15vw] lg:[--target-width:8vw] rounded-md lg:h-[5.3vw] lg:-top-[2vw] bg-green-700 leading-[6vw]"
                  ></motion.div>
                )}
                <h1 className="uppercase leading-[11vw] md:leading-[7vw] lg:leading-[5.8vw] text-5xl font-stretch-50% tracking-tight text-left md:text-6xl font-['Founders_Grotesk_X-Condensed'] lg:text-8xl font-bold">
                  {item}
                </h1>
              </div>
            </div>
          );
        })}
      </div>
      <div className="border-t-[1px] border-zinc-800 mt-62 lg:mt-20 flex flex-col lg:flex-row gap-10 lg:gap-0 items-left lg:justify-between lg:items-center py-15 lg:py-5 px-5 lg:px-20">
        {["For Public and private companies", "From the first page to IPO"].map(
          (item, index) => {
            return (
              <p
                key={index}
                className=" text-white text-md font-light tracking-tight leading-none"
              >
                {item}
              </p>
            );
          }
        )}
        <div className=" flex flex-row gap-2">
          <div className="px-5 py-2 border-[2px] w-36 text-center  lg:w-auto border-zinc-500 rounded-full font-light text-sm lg:uppercase hover:bg-amber-50 hover:transition-colors hover:duration-200 hover:text-black">
            Start the project
          </div>
          <div className="border-[1px] hidden lg:flex items-center justify-center border-zinc-500 w-10 h-10 rounded-full hover:bg-amber-50 hover:transition-transform hover:text-black hover:duration-200">
            <span className="rotate-45">
              <FaArrowUpLong />
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;
