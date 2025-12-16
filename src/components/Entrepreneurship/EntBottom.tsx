"use client";
import React from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

const phrases = [
  " In my entrepreneurial journey, I’ve sought to develop technology that brings meaningful changes to people’s lives. ",
  "\n",
  "I founded AAVAA to develop innovative technology solutions that enhance accessibility for individuals facing hearing and mobility challenges. AAVAA has garnered recognition as an award-winning startup, making significant strides in human-computer interaction. Our groundbreaking applications extend across various sectors, including augmented reality (AR), virtual reality (VR), aerospace, and healthcare, reflecting our commitment to improving user experiences and addressing real-world challenges.",
  "\n",
  "I am also involved in several stealth projects in healthcare and AI, where I advise technically and strategically on developing innovative solutions to tackle pressing challenges. My focus is on fostering advancements that create practical and meaningful technologies to enhance lives.",
];

const EntBottom = () => {
  return (
    <div className=" px-8 md:px-16 lg:px-28 pt-52">
      <div className=" flex flex-col gap-8 items-center justify-center">
        <h1 className="text-transparent text-4xl xl:text-5xl 2xl:text-6xl font-bold uppercase text-center bg-[linear-gradient(to_right,#8f14e6,#e614dc,#e61453,#e68414,#e6e614)] bg-clip-text">
          Driving Innovation and Impact
        </h1>

        <div className="text-white lg:text-lg 2xl:text-2xl whitespace-pre-line">
          <MaskText />
        </div>
      </div>
    </div>
  );
};

export default EntBottom;

export function MaskText() {
  const animation = {
    initial: { y: "100%" },
    enter: (i: any) => ({
      y: "0",
      transition: {
        duration: 0.75,
        ease: [0.33, 1, 0.68, 1],
        delay: 0.075 * i,
      },
    }),
  };

  const { ref, inView, entry } = useInView({
    threshold: 0.75,
    triggerOnce: true,
  });

  return (
    <div ref={ref}>
      {phrases.map((phrase: any, index: any) => {
        return (
          <div key={index} className="overflow-hidden">
            <motion.p
              custom={index}
              variants={animation}
              initial="initial"
              animate={inView ? "enter" : ""}
            >
              {phrase}
            </motion.p>
          </div>
        );
      })}
    </div>
  );
}
