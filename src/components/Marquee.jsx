import { motion } from "motion/react";

const Marquee = () => {
  return (
    <div id="marquee"
      data-scroll
      data-scroll-section
      data-scroll-speed="-.1"
      className="font-['Founders_Grotesk_X-Condensed'] w-full rounded-t-2xl py-5 lg:py-20 text-white bg-[#004D43] overflow-x-hidden "
    >
      <div className="text flex border-t-[0.1vw] border-b-[0.1vw] border-zinc-300 whitespace-nowrap gap-10">
        <motion.h1
          initial={{ x: "0" }}
          animate={{ x: "-100%" }}
          transition={{ repeat: Infinity, ease: "linear", duration: 5 }}
          className="text-[20vw] leading-none uppercase font-extrabold py-5 font-stretch-50% tracking-tight "
        >
          We are Orchi
        </motion.h1>
        <motion.h1
          initial={{ x: "0" }}
          animate={{ x: "-100%" }}
          transition={{ repeat: Infinity, ease: "linear", duration: 5 }}
          className="text-[20vw] leading-none uppercase font-extrabold py-5 font-stretch-50% tracking-tight"
        >
          We are Orchi
        </motion.h1>
      </div>
    </div>
  );
};

export default Marquee;
