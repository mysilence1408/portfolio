"use client";
import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { BsTwitterX, BsInstagram, BsLinkedin, BsYoutube } from "react-icons/bs";

export const Footer = () => {
  const scrollUp = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };
  return (
    <div
      className="relative lg:h-[800px] z-20"
      style={{
        clipPath: "polygon(0% 0, 100% 0%, 100% 100%, 0 100%)",
      }}
    >
      <section className=" flex flex-col justify-center lg:justify-normal gap-4 lg:fixed lg:h-[800px] w-full bottom-0 bg-white text-black px-8 md:px-16 lg:px-28">
        <div className=" flex flex-col md:flex-row gap-8 md:justify-between md:items-center uppercase pb-16 pt-16 lg:pt-64 2xl:pt-36">
          <div className=" flex flex-col gap-4 lg:w-2/4 ">
            <span className="text-sm">copyright:</span>
            <span>naeem komeilipoor</span>
          </div>
          <div className=" flex justify-between items-center md:gap-24">
            <div className=" uppercase flex">
              <div className=" flex flex-col gap-4">
                <span className=" text-sm">connect with me</span>
                <div className="flex items-center gap-4">
                  <Link href="#" target="_blank">
                    <BsTwitterX size={25} />
                  </Link>
                  <Link
                    href="https://www.instagram.com/naeem_komeilipoor_arts"
                    target="_blank"
                  >
                    <BsInstagram size={25} />
                  </Link>
                  <Link
                    href="https://www.linkedin.com/in/naeem-komeilipoor-8103a8142"
                    target="_blank"
                  >
                    <BsLinkedin size={25} />
                  </Link>
                  <Link
                    href="https://www.youtube.com/@naeemkomeilipoor"
                    target="_blank"
                  >
                    <BsYoutube size={25} />
                  </Link>
                </div>
              </div>
            </div>
            <div>
              <motion.button
                initial={{ backgroundColor: "white", color: "black" }}
                whileHover={{
                  backgroundColor: [
                    "hsl(340, 82%, 47%)",
                    "hsl(240, 100%, 50%)",
                  ],
                  color: "white",
                  transition: {
                    duration: 4,
                    ease: "linear",
                    repeat: Infinity,
                    repeatType: "mirror",
                  },
                }}
                onClick={() => scrollUp()}
                className="uppercase text-sm border-2 border-black rounded-full p-6 flex items-center justify-center text-center w-20 h-20"
              >
                back <br /> to top
              </motion.button>
            </div>
          </div>
        </div>

        <div className=" hidden lg:flex items-center overflow-x-hidden">
          <motion.p
            initial={{ translateX: "0%" }}
            animate={{ translateX: "-100%" }}
            transition={{
              duration: 300,
              repeat: Infinity,
              ease: "linear",
            }}
            className=" absolute bottom-10 left-0 origin-bottom-left whitespace-nowrap text-5xl font-black uppercase leading-[0.85] md:text-[200px] 2xl:text-[325px] md:leading-[0.85]"
          >
            I am an entrepreneur, engineer, and scientist with a focus on
            neuroscience, artificial intelligence, and biomedical engineering. I
            have a strong track record of managing successful projects and
            developing innovative solutions that address challenges in
            healthcare and technology, effectively bridging the gap between
            scientific research and practical applications. In addition to my
            scientific pursuits, I have a deep passion for arts, where I can
            express my creativity through music, poetry, short stories,
            photography, and filmmaking. My interest in practical philosophy
            influences my approach to both life and work, inspiring me to
            explore ideas that promote personal growth and benefit humanity.
          </motion.p>
        </div>
      </section>
    </div>
  );
};
