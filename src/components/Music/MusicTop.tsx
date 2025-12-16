"use client";
import Image from "next/image";
import React from "react";
import Disk from "@/../public/images/disk.png";
import { motion } from "framer-motion";
import Barcode from "@/../public/images/barcode.svg";
const MusicTop = () => {
  return (
    <div className=" bg-white h-auto w-full">
      <div className="px-8 md:px-16 lg:px-28 py-36 lg:py-52">
        <div className=" flex flex-col-reverse lg:flex-row gap-16">
          <div
            className="flex-1 flex justify-center items-center"
            style={{
              backgroundImage: "url(../../images/grambg.jpg)",
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 3, ease: "linear" }}
              className=" max-w-fit"
            >
              <Image
                src={Disk}
                alt="gram"
                className=" hidden lg:block"
                width={650}
                height={650}
              />

              <Image
                src={Disk}
                alt="gram"
                className="block lg:hidden"
                width={250}
                height={250}
              />
            </motion.div>
          </div>
          <div className=" flex-1 flex flex-col">
            <div className=" flex items-center gap-8">
              <h3 className=" text-6xl xl:text-7xl 2xl:text-8xl font-bold text-black">
                Crafting
              </h3>
              <Image
                src={Barcode}
                alt="Barcode"
                width={120}
                height={120}
                className="hidden lg:block self-end"
              />
            </div>
            <h3 className=" text-6xl xl:text-7xl 2xl:text-8xl font-bold w-1/2 text-black">
              Emotional Tunes
            </h3>
            <h6 className=" text-xl xl:text-2xl font-bold text-black py-4">
              Transforming moments into auditory experiences.
            </h6>
            <div className="text-sm xl:text-base text-black">
              <p>
                Music has been my soulmate ever since childhood, serving as a
                refuge during my solitary moments and a form of meditation.
                Initially, my musical journey was a deeply personal experience,
                but over time, I felt compelled to share my creations with
                friends and the world. I believe that creating music is one of
                the most profound forms of self-expression.
              </p>
              <br />
              <p>
                I write songs with my guitar and sing them, often beginning with
                a poem that inspires the accompanying music. My recent focus has
                been on traditional Persian music and singing, blending these
                rich cultural roots with modern fusion elements. This fusion
                reflects who I am at heart—a world citizen who embraces diverse
                influences, weaving them into a unique sound that resonates with
                my heritage and my identity.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MusicTop;
