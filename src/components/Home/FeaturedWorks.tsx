"use client";
import React, { ReactNode, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import { FeaturedWorkData } from "./data";

const FeaturedWorks = () => {
  return (
    <div className="pt-52">
      <h1 className="text-4xl xl:text-5xl 2xl:text-6xl text-white font-bold uppercase pb-8 text-center px-8 md:px-16 lg:px-28">
        featured works
      </h1>
      {FeaturedWorkData.map((data) => (
        <TextParallaxContent
          key={data.id}
          imgUrl={data.imgUrl}
          heading={data.title}
          subheading={data.subTitle}
        >
          <div className="px-8 md:px-16 lg:px-28 pb-52 pt-12 space-y-4">
            <>
              <h2 className=" text-white text-3xl font-bold uppercase">
                {data.title}
              </h2>
              <div>
                <p className="mb-4 text-zinc-500 lg:text-lg">
                  {data.description}
                </p>

                <Link href={data.link} target="_blank" className="group">
                  <button className="text-white font-medium px-3 py-2 text-sm 2xl:text-base rounded-md overflow-hidden relative transition-transform lg:hover:scale-105 lg:active:scale-95 duration-300 ease-in-out">
                    <span className="relative z-10">Explore</span>
                    <motion.div
                      initial={{ left: 0 }}
                      animate={{ left: "-300%" }}
                      transition={{
                        repeat: Infinity,
                        repeatType: "mirror",
                        duration: 4,
                        ease: "linear",
                      }}
                      className="bg-[linear-gradient(to_right,#8f14e6,#e614dc,#e61453,#e68414,#e6e614)] absolute z-0 inset-0 w-[400%]"
                    ></motion.div>
                  </button>
                </Link>
              </div>
            </>
          </div>
        </TextParallaxContent>
      ))}
    </div>
  );
};
export default FeaturedWorks;

const IMG_PADDING = 12;

const TextParallaxContent = ({
  imgUrl,
  subheading,
  heading,
  children,
}: {
  imgUrl: string;
  subheading: string;
  heading: string;
  children: ReactNode;
}) => {
  return (
    <div>
      <div className="relative h-[150vh] px-[8px]">
        <StickyImage imgUrl={imgUrl} />
        <OverlayCopy heading={heading} subheading={subheading} />
      </div>
      {children}
    </div>
  );
};

const StickyImage = ({ imgUrl }: { imgUrl: string }) => {
  const targetRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["end end", "end start"],
  });

  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.85]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);

  return (
    <motion.div
      style={{
        backgroundImage: `url(${imgUrl})`,
        height: `calc(100vh - ${IMG_PADDING * 2}px)`,
        top: IMG_PADDING,
        scale,
      }}
      ref={targetRef}
      className="sticky z-0 overflow-hidden bg-center bg-cover"
    >
      <motion.div
        className="absolute inset-0 bg-black/50"
        style={{
          opacity,
        }}
      />
    </motion.div>
  );
};

const OverlayCopy = ({
  subheading,
  heading,
}: {
  subheading: string;
  heading: string;
}) => {
  const targetRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [250, -250]);
  const opacity = useTransform(scrollYProgress, [0.25, 0.5, 0.75], [0, 1, 0]);

  return (
    <motion.div
      style={{
        y,
        opacity,
      }}
      ref={targetRef}
      className="absolute left-0 top-0 flex h-screen w-full flex-col items-center justify-center text-white"
    >
      <p
        className="mb-2 text-center text-xl md:mb-4 md:text-3xl"
        style={{ textShadow: "0 10px 15px black" }}
      >
        {subheading}
      </p>
      <p
        className="text-center text-4xl font-bold md:text-7xl uppercase"
        style={{ textShadow: "0 10px 15px black" }}
      >
        {heading}
      </p>
    </motion.div>
  );
};
