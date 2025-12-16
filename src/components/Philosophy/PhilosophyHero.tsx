"use client";
import React, { useRef } from "react";
import philosophyImage from "/public/images/marcus.png";
import Image from "next/image";
import { useScroll, useTransform, motion } from "framer-motion";

const PhilosophyHero = () => {
  const container = useRef(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start 50%", "end 40%"],
  });

  const opacity = useTransform(scrollYProgress, [0, 1], ["0.3", "1"]);

  return (
    <div className=" px-8 md:px-16 lg:px-28 pt-36 lg:pt-52">
      <div className=" bg-[#1c1c1c] h-screen w-full relative rounded-lg overflow-hidden">
        <motion.h1
          style={{ opacity: opacity }}
          ref={container}
          className="text-5xl sm:text-6xl md:text-7xl lg:text-9xl blur-[2px] lg:blur-[6px] 2xl:blur-[10px] 2xl:text-[12rem] font-bold text-white absolute z-0 top-0 left-0 right-0 bottom-0 w-fit h-fit m-auto uppercase"
        >
          Philosophy
        </motion.h1>
        <div className=" absolute left-0 right-0 m-auto bottom-0 w-fit h-fit z-10">
          <Image
            src={philosophyImage}
            alt="philosophyImage"
            className=" w-full h-[600px] md:h-[350px] lg:h-screen object-cover object-top"
          />
        </div>
      </div>
    </div>
  );
};

export default PhilosophyHero;
