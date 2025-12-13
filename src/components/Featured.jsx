
import { motion, useAnimation } from "motion/react";
import React from "react";

const Featured = () => {
  const all = [useAnimation(), useAnimation()];
  const handleHover = (index) => {
    all[index].start({
      y: "0",
    });
  };
  const handlehoverEnd = (index) => {
    all[index].start({
      y: "100%",
    });
  };
  return (
    <div id="featured" className='w-full py-5 lg:py-20 font-["Neue_Montreal"]'>
      <div className="w-full lg:px-20 px-5 border-b-[1px] border-zinc-700 pb-5 lg:pb-20">
        <h1 className="lg:text-8xl text-4xl tracking-tight">
          Featured Projects
        </h1>
      </div>
      <div className=" px-8 lg:px-20">
        <div className="cards w-full lg:flex gap-10 ">
          <motion.div
            onHoverStart={() => {
              handleHover(0);
            }}
            onHoverEnd={()=>handlehoverEnd(0)}
            className=" relative cardcontainer rounded-2xl mt-5 lg:w-1/2 h-[40vh] lg:h-[75vh] "
          >
            <h1 className="card hidden overflow-hidden lg:flex absolute -translate-y-1/2 -translate-x-1/2 top-1/2 left-full tracking-tighter leading-none z-9 text-[#CDEA68] -mb-10 font-semibold  font-['Frounders_Grotest_X_Condensed'] text-8xl">
              {"FYDE".split("").map((item, index) => (
                <motion.span
                  initial={{ y: "100%" }}
                  transition={{ ease: [0.22, 1, 0.36, 1], delay: index * 0.05 }}
                  animate={all[0]}
                  className="inline-block"
                >
                  {item}
                </motion.span>
              ))}
            </h1>
            <h1 className="uppercase ">• Salience Labs</h1>
            <div className="card rounded-2xl w-full h-full mt-2">
              <img
                className="rounded-2xl w-full h-full bg-cover hover:scale-75 transition-transform"
                src="https://ochi.design/wp-content/uploads/2025/02/Salience_Website_cover-663x551.png"
                alt=""
              />
            </div>
            <h1 className="hidden lg:flex border-[1px] px-3 py-2 rounded-full w-36 uppercase text-sm text-center mt-2">
              Brand identity
            </h1>
          </motion.div>
          <motion.div
            onHoverStart={() => {
              handleHover(1);
            }}
            onHoverEnd={()=>handlehoverEnd(1)}
            className="relative cardcontainer rounded-2xl mt-5 lg:w-1/2 h-[40vh] lg:h-[75vh] "
          >
            <h1
              className="hidden overflow-hidden lg:flex absolute -translate-y-1/2 translate-x-1/2 top-1/2 right-full tracking-tighter 
             leading-none z-9 text-[#CDEA68] -mb-10 font-semibold font-['Frounders_Grotest_X_Condensed'] text-8xl "
            >
              {"VISE".split("").map((item, index) => (
                <motion.span
                  initial={{ y: "100%" }}
                  transition={{ ease: [0.22, 1, 0.36, 1], delay: index * 0.05 }}
                  animate={all[1]}
                  className="inline-block"
                >
                  {item}
                </motion.span>
              ))}
            </h1>
            <h1 className="uppercase mt-11 lg:mt-0">• Medallia Experience</h1>
            <div className="card rounded-2xl h-full mt-2 lg:mt-2">
              <img
                className="rounded-2xl w-full h-full bg-cover hover:scale-75 transition-transform"
                src="https://ochi.design/wp-content/uploads/2025/08/Med_Website_0.png"
                alt=""
              />
            </div>
            <h1 className="lg:flex hidden  border-[1px] px-3 py-2 rounded-full w-30 uppercase text-sm text-center mt-2 ">
              Conference
            </h1>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Featured;
