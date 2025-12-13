import React from "react";

const Cards = () => {
  return (
    <div
    id="card"
      data-scroll
      data-scroll-speed="1.6"
      className="mt-15 lg:mt-0 items-center flex flex-col lg:flex-row gap-5 w-full h-screen bg-zinc-900 px-5 lg:px-32"
    >
      <div className="cardcontainer w-70 lg:w-1/2 h-[50vh] ">
        <div className="card relative rounded-2xl card w-full h-full bg-[#004D43] flex items-center justify-center">
          <img
            className="w-32 "
            src="https://ochi.design/wp-content/uploads/2022/04/logo001.svg"
            alt=""
          />
          <button className="absolute left-10 bottom-10 px-5 py-3 border-[1px] rounded-full">
            &copy;2019-2025
          </button>
        </div>
      </div>
      <div className="cardcontainer flex flex-col lg:flex-row gap-5 w-1/2 h-[50vh] items-center ">
        <div className="relative flex items-center justify-center card rounded-2xl w-70 h-60 lg:w-1/2 lg:h-full bg-[#010d0c]">
          <img
            className="w-32 "
            src="https://ochi.design/wp-content/uploads/2022/04/logo002.svg"
            alt=""
          />
          <button className="absolute left-10 bottom-10 px-5 py-3 border-[1px] rounded-full hidden lg:flex">
            &copy;2019-2025
          </button>
        </div>
        <div className="relative flex items-center justify-center card w-70 h-60 rounded-2xl lg:w-1/2 lg:h-full bg-[#212121]">
          <img
            className="w-32 "
            src="https://ochi.design/wp-content/uploads/2022/04/logo003.png"
            alt=""
          />
          <button className="absolute left-10 bottom-10 px-5 py-3 border-[1px] rounded-full hidden lg:flex">
            &copy;2019-2025
          </button>
        </div>
      </div>
    </div>
  );
};

export default Cards;
