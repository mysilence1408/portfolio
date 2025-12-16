"use client";
import React from "react";
import { patentData } from "./data";
import { motion } from "framer-motion";
import Link from "next/link";

const ScienceEnd = () => {
  return (
    <div className=" py-52 bg-black px-8 md:px-16 lg:px-28">
      <h1 className="pb-8 text-4xl xl:text-5xl 2xl:text-6xl text-center text-white font-bold uppercase">
        Patents
      </h1>
      <div className="flex items-center lg:items-start justify-between">
        <div className=" flex flex-col pt-8 lg:pt-16 gap-28 lg:gap-0 lg:w-[70%]">
          {patentData.map((data) => (
            <div
              key={data.id}
              className="lg:h-screen lg:w-[70%] lg:last:h-96 flex flex-col gap-8"
            >
              <span className=" text-zinc-500 text-sm 2xl:text-base">
                {data.date}
              </span>
              <h1 className=" text-white text-2xl 2xl:text-4xl uppercase">
                {data.title}
              </h1>
              <div className=" text-zinc-500 2xl:text-lg line-clamp-2">
                {data.description}
              </div>
              <Link href={data.link} target="_blank">
                <motion.button
                  initial={{ backgroundColor: "hsl(340, 82%, 47%)" }}
                  animate={{
                    backgroundColor: [
                      "hsl(340, 82%, 47%)",
                      "hsl(240, 100%, 50%)",
                    ],
                    transition: {
                      duration: 5,
                      repeat: Infinity,
                      repeatType: "mirror",
                    },
                  }}
                  className=" text-white self-start px-4 py-2 text-sm 2xl:text-base rounded-md transition-transform lg:hover:scale-105 lg:active:scale-95 duration-300 ease-in-out"
                >
                  Explore
                </motion.button>
              </Link>
            </div>
          ))}
        </div>
        <div className="sticky top-16 hidden lg:block w-[30%]">
          <video
            src="/videos/circle.mp4"
            autoPlay
            muted
            playsInline
            loop
            className="object-cover"
          ></video>
        </div>
      </div>
    </div>
  );
};

export default ScienceEnd;
