"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";
import { IoMdPlay } from "react-icons/io";
import { BiSolidVolumeFull, BiSolidVolumeMute } from "react-icons/bi";

const ScienceHero = () => {
  const [muted, setMuted] = useState(true);

  const toggleMute = () => {
    setMuted(!muted);
  };
  return (
    <div className=" relative px-8 md:px-16 lg:px-28 bg-white space-y-16 pt-36 lg:pt-52 pb-16 h-auto w-full">
      <div className=" flex flex-col gap-2 overflow-hidden ">
        <motion.div
          animate={{ translateX: ["-100%", "100%"] }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear",
          }}
          className="flex justify-between items-center font-bold gap-4 lowercase text-xs lg:text-base"
        >
          <div className=" flex items-center gap-1">
            <IoMdPlay /> <span>science</span>
          </div>
          <div className=" flex items-center gap-1">
            <IoMdPlay /> <span>science</span>
          </div>
          <div className=" flex items-center gap-1">
            <IoMdPlay /> <span>science</span>
          </div>
          <div className=" flex items-center gap-1">
            <IoMdPlay /> <span>science</span>
          </div>
          <div className=" flex items-center gap-1">
            <IoMdPlay /> <span>science</span>
          </div>
        </motion.div>
        <div className=" relative group">
          <video
            src="/videos/science.mp4"
            autoPlay
            loop
            playsInline
            muted={muted}
            className="rounded-lg w-full max-h-[300px] lg:max-h-[450px] 2xl:max-h-[650px] object-cover object-center"
          ></video>
          <button
            onClick={toggleMute}
            className="scienceVolumeBtn hidden absolute top-0 left-0 right-0 bottom-0 lg:w-[130px] lg:h-[80px] 2xl:w-[160px] 2xl:h-[100px] lg:flex items-center justify-center m-auto opacity-0 group-hover:opacity-100 bg-white rounded-full hover:scale-110"
          >
            {muted ? (
              <BiSolidVolumeMute size={30} color="#f87171" />
            ) : (
              <BiSolidVolumeFull size={30} color="#f87171" />
            )}
          </button>
        </div>

        <motion.div
          animate={{ translateX: ["100%", "-100%"] }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear",
          }}
          className="flex justify-between items-center font-bold gap-4 lowercase text-xs lg:text-base"
        >
          <div className=" flex items-center gap-1">
            <IoMdPlay /> <span>science</span>
          </div>
          <div className=" flex items-center gap-1">
            <IoMdPlay /> <span>science</span>
          </div>
          <div className=" flex items-center gap-1">
            <IoMdPlay /> <span>science</span>
          </div>
          <div className=" flex items-center gap-1">
            <IoMdPlay /> <span>science</span>
          </div>
          <div className=" flex items-center gap-1">
            <IoMdPlay /> <span>science</span>
          </div>
        </motion.div>
      </div>
      <div className=" space-y-4">
        <h6 className=" font-bold text-2xl 2xl:text-4xl capitalize">
          Academic background:
        </h6>
        <p className="2xl:text-lg">
          My scientific journey began with a solid academic foundation in
          electrical engineering and biomedical engineering, which later
          expanded into human movement science, neuroscience, machine learning,
          and artificial intelligence. Additionally, I have pursued
          self-directed studies in materials science, focusing on sensor
          development.
        </p>
        <p className="2xl:text-lg">
          After starting my studies in my home country, Iran, I had the
          opportunity to work and study across various countries, including
          Sweden, the Netherlands, Italy, Finland, Northern Ireland, and others,
          before settling in Canada. This diverse background has enriched my
          understanding of science and technology, allowing me to integrate
          knowledge from multiple disciplines to tackle complex challenges.
        </p>
      </div>
    </div>
  );
};

export default ScienceHero;
