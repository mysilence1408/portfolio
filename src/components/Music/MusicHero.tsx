import Image from "next/image";
import React from "react";
import MusicImg from "@/../public/images/music.jpg";

const MusicHero = () => {
  return (
    <div className="relative">
      <Image
        src={MusicImg}
        alt="Guitar"
        className="w-full h-screen md:h-auto lg:h-screen object-cover"
      />
      <div className=" absolute top-0 left-0 right-0 bottom-0 bg-black/50 z-0" />
      <div className="absolute top-0 left-0 lg:left-0 right-0 bottom-0 w-fit h-fit m-auto lg:mx-0 uppercase font-black flex flex-col md:pt-16 justify-center z-10 px-8 md:px-16 lg:px-28 ">
        <h2
          className="text-7xl lg:text-8xl xl:[9rem] 2xl:text-[10rem] md:w-1/2 text-white"
          style={{ textShadow: "0 10px 15px black" }}
        >
          Where Sound
        </h2>
        <h2
          className="text-7xl lg:text-8xl xl:[9rem] 2xl:text-[10rem] text-white pb-8"
          style={{ textShadow: "0 10px 15px black" }}
        >
          Meets Soul
        </h2>
        <div className=" flex flex-col gap-8">
          <span
            className="text-white text-sm 2xl:text-lg"
            style={{ textShadow: "0 10px 15px black" }}
          >
            A Journey Through Emotion and Expression
          </span>
          <span className="text-black bg-[#d6fe69] w-fit italic px-1 sm:px-2 2xl:px-3 py-[2px] sm:py-1 2xl:py-2 -rotate-12 text-xs 2xl:text-base mb-8">
            Scroll Down
          </span>
        </div>
      </div>
    </div>
  );
};

export default MusicHero;
