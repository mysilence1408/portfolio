"use client";
import React, { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { CiVolumeMute } from "react-icons/ci";
import { CiVolumeHigh } from "react-icons/ci";

const elementsHideShow = {
  hide: {
    opacity: 0,
  },
  show: {
    opacity: 1,
    transition: {
      duration: 1,
      delay: 5.5,
    },
  },
};

const lineBlur = {
  visible: {
    filter: ["blur(0px)", "blur(3px)", "blur(0px)"],
    transition: {
      duration: 2,
      delay: 6.5,
      ease: "easeInOut",
    },
  },
};

const Hero = () => {
  const [muted, setMuted] = useState(true);

  const toggleMute = () => {
    setMuted(!muted);
  };

  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 40%", "start 10%"],
  });
  const yProgress = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const opacityProgress = useTransform(scrollYProgress, [0, 1], [1, 0]);
  return (
    <div className="relative">
      <video
        src="/videos/hero.mp4"
        autoPlay
        muted={muted}
        playsInline
        loop
        className="h-screen w-full object-cover object-center"
      ></video>
      <div className="bg-black/50 absolute top-0 left-0 right-0 bottom-0 z-0" />
      <motion.div variants={elementsHideShow} initial="hide" animate="show">
        <div>
          <motion.div
            variants={lineBlur}
            animate="visible"
            className="absolute top-32 left-8 md:left-16 lg:left-28 bg-white w-5 h-[2px] rotate-90 md:hidden lg:block"
          />
          <motion.div
            variants={lineBlur}
            animate="visible"
            className="absolute top-[118px] left-[41px] md:left-[73px] lg:left-[122px] bg-white w-5 h-[2px] md:hidden lg:block  "
          />
        </div>
        <div>
          <motion.div
            variants={lineBlur}
            animate="visible"
            className="absolute bottom-60 lg:bottom-32 left-8 md:left-16 lg:left-28 bg-white w-5 h-[2px] rotate-90 md:hidden lg:block "
          />
          <motion.div
            variants={lineBlur}
            animate="visible"
            className="absolute bottom-[229px] lg:bottom-[118px] left-[41px] md:left-[73px] lg:left-[122px] bg-white w-5 h-[2px]  md:hidden lg:block "
          />
        </div>
        <div>
          <motion.div
            variants={lineBlur}
            animate="visible"
            className="absolute top-32 right-8 md:right-16 lg:right-28 bg-white w-5 h-[2px] rotate-90 md:hidden lg:block "
          />
          <motion.div
            variants={lineBlur}
            animate="visible"
            className="absolute top-[118px] right-[41px] md:right-[73px] lg:right-[122px] bg-white w-5 h-[2px] md:hidden lg:block  "
          />
        </div>
        <div>
          <motion.div
            variants={lineBlur}
            animate="visible"
            className="absolute bottom-60 lg:bottom-32 right-8 md:right-16 lg:right-28 bg-white w-5 h-[2px] rotate-90 md:hidden lg:block "
          />
          <motion.div
            variants={lineBlur}
            animate="visible"
            className="absolute bottom-[229px] lg:bottom-[118px] right-[41px] md:right-[73px] lg:right-[122px] bg-white w-5 h-[2px] md:hidden lg:block  "
          />
        </div>

        <motion.div
          ref={ref}
          style={{
            y: yProgress,
            opacity: opacityProgress,
          }}
          className="absolute bottom-0 lg:bottom-40 px-8 lg:px-0 pb-12 lg:pb-0 lg:left-36 flex flex-col gap-2 lg:gap-4 lg:w-1/2"
        >
          <h3
            className="text-white text-xl sm:text-2xl lg:text-3xl 2xl:text-4xl font-bold uppercase"
            style={{ textShadow: "0 10px 15px black" }}
          >
            Entrepreneur. Innovator. Scientist. Artist.
          </h3>
          <p className="text-white text-sm lg:text-lg 2xl:text-2xl font-extralight">
            Blending science, creativity, and innovation to shape a better
            future, {"I’m"} focused on solving real-world problems, building
            impactful solutions, and exploring the world through art,
            technology, and thoughtful inquiry.
          </p>
        </motion.div>
      </motion.div>

      <motion.div
        variants={elementsHideShow}
        initial="hide"
        animate="show"
        className="absolute bottom-40 right-16 md:right-28 lg:right-36 text-white lg:text-lg 2xl:text-xl hidden lg:block"
      >
        <button onClick={toggleMute}>
          <div className="flex items-center gap-2">
            {muted ? "VOLUME OFF" : "VOLUME ON"}
            {muted ? (
              <CiVolumeMute size={30} color="#fff" />
            ) : (
              <CiVolumeHigh size={30} color="#fff" />
            )}
          </div>
        </button>
      </motion.div>
    </div>
  );
};

export default Hero;
