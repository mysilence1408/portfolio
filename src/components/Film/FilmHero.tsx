"use client";
import React from "react";
import { motion } from "framer-motion";

const FilmHero = () => {
  return (
    <div className="relative">
      <motion.img
        initial={{ height: "10vh" }}
        animate={{ height: "100vh" }}
        transition={{ duration: 1, delay: 0.1, ease: "easeInOut" }}
        src="/images/theatre.png"
        alt="theatre"
        className="object-cover object-center w-full"
      />

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5, delay: 0.5, ease: "easeInOut" }}
        className=" absolute top-0 left-0 right-0 px-8 md:px-16 lg:px-28 bottom-0 w-fit h-fit m-auto text-white max-w-6xl text-2xl lg:text-4xl text-center font-bold"
        style={{ textShadow: "0 10px 15px black" }}
      >
        My love for filmmaking ignited with my short film “Chewing Seconds
        Over.” Though {"I’ve"} only completed this one project so far, my
        passion for storytelling through film endures, and I look forward to
        developing my next project when time allows.
      </motion.p>
    </div>
  );
};

export default FilmHero;
