import React from "react";
import { ArtData } from "./data";
import { RiArrowRightDoubleLine } from "react-icons/ri";
import Link from "next/link";
const ArtsParallax = () => {
  return (
    <div className=" flex flex-col">
      {ArtData.map((data) => (
        <div
          key={data.id}
          className=" relative w-full h-[90vh] bg-cover bg-center lg:bg-fixed flex flex-col justify-center items-center px-8 md:px-16 lg:px-28"
          style={{
            backgroundImage: `url(${data.image})`,
          }}
        >
          <div className="absolute top-0 left-0 bottom-0 right-0 bg-black/40" />
          <div className="space-y-5 lg:space-y-10">
            <h3
              className=" text-4xl lg:text-8xl 2xl:text-9xl relative z-10 uppercase font-bold text-center tracking-widest text-white"
              style={{ textShadow: "0 10px 15px black" }}
            >
              {data.title}
            </h3>
            <p
              className=" text-lg lg:text-2xl relative z-10 text-center font-semibold text-white"
              style={{ textShadow: "0 10px 15px black" }}
            >
              {data.subtitle}
            </p>
            <Link href={data.href} className="flex justify-center ">
              <button className=" bg-transparent lg:hover:bg-white text-white transition duration-300 ease-in-out lg:hover:text-black font-semibold border-2 border-white w-fit p-4 text-xs lg:text-base 2xl:px-10 2xl:py-5 uppercase relative z-10 flex items-center gap-1 tracking-[0.2em] group">
                learn more
                <RiArrowRightDoubleLine />
              </button>
            </Link>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ArtsParallax;
