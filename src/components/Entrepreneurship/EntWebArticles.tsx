"use client";
import React from "react";
import { WebArticlesData } from "./data";
import { motion } from "framer-motion";
import Link from "next/link";

const EntWebArticles = () => {
  return (
    <div className=" px-8 md:px-16 lg:px-28 pt-52 pb-52 lg:pb-0">
      <div>
        <h1 className="pb-8 text-4xl xl:text-5xl 2xl:text-6xl text-center text-white font-bold uppercase">
          Web Articles
        </h1>
        <div className=" flex flex-col items-center justify-center gap-16 lg:gap-0">
          {WebArticlesData.map((article, index) => (
            <div
              key={index}
              className=" lg:h-screen w-full lg:sticky lg:top-8 overflow-hidden"
            >
              <div className="border border-zinc-700 bg-gradient-to-br from-zinc-950 to-zinc-900 py-16 px-8 h-auto lg:h-[400px] 2xl:h-[500px] text-white rounded-lg w-full flex flex-col gap-8 lg:gap-16 items-center justify-center">
                <h6 className="text-center text-2xl lg:line-clamp-2 uppercase">
                  {article.title}
                </h6>
                <div className=" flex flex-col items-center justify-center gap-8 lg:gap-16">
                  <p className="text-center line-clamp-2 text-zinc-500">
                    {article.description}
                  </p>
                  <Link href={article.link} target="_blank">
                    <motion.button
                      initial={{ backgroundColor: "hsl(340, 82%, 47%)" }}
                      animate={{
                        backgroundColor: [
                          "hsl(340, 82%, 47%)",
                          "hsl(240, 100%, 50%)",
                        ],
                        transition: {
                          duration: 5,
                          repeat: Infinity,
                          repeatType: "mirror",
                        },
                      }}
                      className=" text-white self-start px-4 py-2 text-sm 2xl:text-base rounded-md transition-transform lg:hover:scale-105 lg:active:scale-95 duration-300 ease-in-out"
                    >
                      Explore
                    </motion.button>
                  </Link>
                </div>
                <div className="absolute lg:-top-28 lg:-right-28 2xl:-top-16 2xl:-right-16 hidden lg:block">
                  <motion.svg
                    animate={{ rotate: 360 }}
                    transition={{
                      duration: 10,
                      repeat: Infinity,
                      delay: index * 1,
                      ease: "linear",
                    }}
                    width="200"
                    height="200"
                    className="pointer-events-none"
                  >
                    <path
                      id="circlePath"
                      d="M100,100 m-100,0 a100,100 0 1,0 200,0 a100,100 0 1,0 -200,0"
                      fill="none"
                    />
                    <text>
                      <textPath
                        href="#circlePath"
                        fill={article.color}
                        className="text-xl uppercase font-black transition-opacity duration-700 ease-out "
                      >
                        Latest tech insights on AI, healthcare, and innovation
                      </textPath>
                    </text>
                  </motion.svg>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default EntWebArticles;
