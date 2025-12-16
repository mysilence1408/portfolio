"use client";
import { useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import React, { useRef } from "react";
import { motion } from "framer-motion";
import Img1 from "@/../public/images/typewriter.jpg";
import Img2 from "@/../public/images/reading.jpg";
import Img3 from "@/../public/images/flower.png";
import Img4 from "@/../public/images/book.jpg";
import Img5 from "@/../public/images/bookstore.jpg";

const StoryTop = () => {
  const container = useRef(null);
  const { scrollYProgress } = useScroll();

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "-100%"]);
  return (
    <div className="px-8 md:px-16 lg:px-28 py-36 lg:py-52 bg-white">
      <div className=" flex flex-col lg:flex-row items-center justify-center gap-16 ">
        <div className="lg:w-1/2">
          <p className=" text-black text-2xl lg:text-4xl font-bold">
            I write short stories to capture fleeting moments and explore the
            depths of human experiences. Most of these tales were crafted during
            my teens and early twenties. Stay tuned for more stories to come.
          </p>
        </div>
        <div ref={container} className=" flex lg:w-1/2 items-end gap-8">
          <motion.div
            style={{ translateY: y }}
            className=" flex flex-col gap-8"
          >
            <Image
              src={Img1}
              alt="..."
              className="w-[146px] h-[217px] lg:w-[256px] lg:h-[363px] rounded-lg object-cover object-center"
              style={{ boxShadow: "0 10px 15px gray" }}
            />
            <Image
              src={Img2}
              alt="..."
              className="w-[146px] h-[217px] lg:w-[256px] lg:h-[363px] rounded-lg object-cover object-center"
              style={{ boxShadow: "0 10px 15px gray" }}
            />
          </motion.div>
          <div className=" flex flex-col gap-8">
            <Image
              src={Img3}
              alt="..."
              className="w-[146px] h-[217px] lg:w-[256px] lg:h-[363px] rounded-lg object-cover object-center"
              style={{ boxShadow: "0 10px 15px gray" }}
            />
            <Image
              src={Img4}
              alt="..."
              className="w-[146px] h-[217px] lg:w-[256px] lg:h-[363px] rounded-lg object-cover object-center"
              style={{ boxShadow: "0 10px 15px gray" }}
            />
            <Image
              src={Img5}
              alt="..."
              className="w-[146px] h-[217px] lg:w-[256px] lg:h-[363px] rounded-lg object-cover object-center"
              style={{ boxShadow: "0 10px 15px gray" }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default StoryTop;
