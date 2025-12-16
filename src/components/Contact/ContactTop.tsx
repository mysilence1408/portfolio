"use client";
import React, { useRef } from "react";
import ContactImg from "@/../public/images/contact.webp";
import Image from "next/image";
import { useScroll, useTransform, motion } from "framer-motion";

const ContactTop = () => {
  const container = useRef(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start start", "end start"],
  });

  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.2]);
  return (
    <div className=" px-8 md:px-16 lg:px-28 pt-36 lg:pt-52">
      <div className=" flex flex-col lg:items-stretch lg:flex-row gap-8">
        <div className=" flex flex-col gap-8 justify-between flex-1">
          <h3 className=" text-white text-6xl 2xl:text-8xl uppercase font-bold">
            Get in Touch
          </h3>
          <p className="text-lg lg:text-xl 2xl:text-2xl max-w-[500px] text-white">
            If you would like to reach out or have any questions, please use
            this page to contact me directly.
          </p>
          <div className=" flex flex-col gap-2 text-sm lg:text-lg text-white">
            <p>Location</p>
            <p>Montreal, Canada</p>
          </div>
        </div>
        <motion.div ref={container} className=" flex-1 overflow-hidden">
          <motion.div style={{ scale: scale }}>
            <Image
              src={ContactImg}
              alt="Map"
              className="object-cover object-center"
            />
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default ContactTop;
