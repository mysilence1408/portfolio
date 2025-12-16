"use client";
import Image from "next/image";
import React, { useRef } from "react";
import School from "/public/images/school_of_athens.jpg";
import { useScroll, useTransform, motion } from "framer-motion";

const PhilosophyBottom = () => {
  const container = useRef(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start end", "end end"],
  });

  const zProgress = useTransform(scrollYProgress, [0, 1], ["30deg", "0deg"]);
  const opacityProgress = useTransform(scrollYProgress, [0, 1], [0, 1]);
  return (
    <div className=" px-8 md:px-16 lg:px-28 pt-24 pb-52">
      <div className=" max-w-7xl mx-auto space-y-8">
        <h1 className=" text-white text-4xl xl:text-5xl 2xl:text-6xl font-bold text-center uppercase">
          Philosophy
        </h1>
        <motion.div
          ref={container}
          style={{
            rotateX: zProgress,
            rotateY: zProgress,
            opacity: opacityProgress,
          }}
          className=" flex flex-col lg:flex-row items-center justify-center gap-8 bg-[#1c1c1c] p-8 h-auto w-full rounded-lg"
        >
          <div className=" lg:w-1/3">
            <Image
              src={School}
              alt="Me"
              className="w-[900px] h-[600px] object-cover rounded-lg"
            />
          </div>
          <div className=" text-white lg:w-2/3">
            <p>
              I am deeply interested in everyday philosophy—particularly in how
              the pursuit of wisdom can help us live better and lead more
              flourishing lives. At its core, philosophy was first developed as
              a means of cultivating a love for wisdom, aiming to foster
              personal growth and understanding. This stands in stark contrast
              to the contemporary view of philosophy as a rigid academic
              discipline that often feels daunting and unapproachable.
            </p>
            <br />
            <p>
              My philosophical journey has taken me through the wisdom of
              ancient Persia with Zoroaster, followed by the giants of Ancient
              Greece, including Thales, Heraclitus, Pythagoras, and Socrates.
              {"I’ve"} immersed myself in the teachings of Chinese sages like
              Confucius and the reflections of Roman philosophers such as Marcus
              Aurelius.
            </p>
            <br />
            <p>
              The insights of more recent thinkers, including Baruch Spinoza and
              Friedrich Nietzsche, have also shaped my understanding of
              existence and the human condition. Each of these philosophers has
              influenced my thoughts, enriching my perspective on life and its
              complexities.
            </p>
            <br />
            <p>
              Currently, I am working on a book that encapsulates my
              philosophical endeavours and insights, and I hope to share it
              soon. My aim is to illuminate how philosophy can serve as a
              practical tool for personal growth and fulfilment in our everyday
              lives.
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default PhilosophyBottom;
