"use client";
import { useScroll, motion, useTransform } from "framer-motion";
import React, { useRef } from "react";

const EntTop = () => {
  const container = useRef(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["end end", "end start"],
  });

  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.6]);
  return (
    <div className="pt-36 lg:pt-52">
      <div className=" flex flex-col gap-16">
        <div className=" flex flex-col lg:flex-row gap-8 lg:gap-16 px-8 md:px-16 lg:px-28 lg:items-center">
          <div className="flex flex-col gap-4 ">
            <motion.span
              initial={{ y: -50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{
                duration: 0.2,
                delay: 0.5,
                ease: "easeInOut",
                type: "spring",
                stiffness: 100,
                damping: 10,
              }}
              className=" bg-transparent font-semibold w-fit text-xs lg:text-lg px-1 lg:px-3 text-white border-[1px] lg:border-2 border-white rounded-md capitalize"
            >
              entrepreneurship
            </motion.span>
            <h3 className="text-4xl xl:text-5xl 2xl:text-6xl text-white uppercase font-bold">
              Innovating with Purpose
            </h3>
          </div>
          <p className="text-sm lg:text-lg 2xl:text-xl text-zinc-500">
            Entrepreneurship to me is about bringing ideas to life, creating
            solutions that empower people, and making a meaningful impact along
            the way.
          </p>
        </div>
        <div ref={container}>
          <motion.img
            style={{ scale: scale }}
            src="/images/me/img1.jpg"
            alt="aboutImg"
            className="w-full max-h-[300px] lg:max-h-[450px] 2xl:max-h-[650px] object-cover object-center"
          />
        </div>
        ;
      </div>
    </div>
  );
};

export default EntTop;
