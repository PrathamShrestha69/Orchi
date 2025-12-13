import React, { useEffect, useState } from "react";

const Eyes = () => {
  const [rotate, setRotate] = useState(0);
  useEffect(() => {
    window.addEventListener("mousemove", (e) => {
      let mouseX = e.clientX;
      let mouseY = e.clientY;

      let deltaX = mouseX - window.innerWidth / 2;
      let deltaY = mouseY - window.innerHeight / 2;

      var angle = Math.atan2(deltaY, deltaX) * (180 / Math.PI);
      setRotate(angle - 180);
    });
  });

  return (
    <div className="hidden lg:flex eyes w-full h-screen overflow-hidden">
      <div
        data-scroll
        data-scroll-speed="-0.7"
        className='relative w-full h-full bg-center bg-cover bg-[url("https://ochi.design/wp-content/uploads/2022/05/Top-Viewbbcbv-1-1440x921.jpg")]'
      >
        <div className="flex absolute top-64 left-1/3 -traslate-x-[50%] -traslate-y-[50%] gap-10">
          <div className="flex items-center justify-center rounded-full w-[15vw] h-[15vw] bg-green-100">
            <div className="relative rounded-full w-2/3 h-2/3 bg-zinc-900">
              <div
                style={{
                  transform: `translate(-50%,50%) rotate(${rotate}deg)`,
                }}
                className="line absolute top-15 left-39 -translate-x-[50%]  -translate-y-[50%] w-full h-10"
              >
                <div className="rounded-full w-10 h-10  bg-zinc-50"></div>
              </div>
            </div>
          </div>
          <div className="flex items-center justify-center rounded-full w-[15vw] h-[15vw] bg-green-100">
            <div className="relative rounded-full w-2/3 h-2/3 bg-zinc-900">
              <div
                style={{
                  transform: `translate(-50%,50%) rotate(${rotate}deg)`,
                }}
                className="line absolute  top-15 left-39 -translate-x-[50%] -translate-y-[50%] w-full h-10"
              >
                <div className="rounded-full w-10 h-10 bg-zinc-50"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Eyes;
