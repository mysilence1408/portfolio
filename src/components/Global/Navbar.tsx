"use client";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import { HiArrowUpRight } from "react-icons/hi2";
import { motion, AnimatePresence } from "framer-motion";

const links = [
  { id: 1, title: "Entrepreneur", url: "/entrepreneurship" },
  { id: 2, title: "Arts", url: "/arts" },
  { id: 3, title: "Science", url: "/science" },
  { id: 4, title: "Philosophy", url: "/philosophy" },
  { id: 5, title: "Media", url: "/media" },
];

const navMenu = {
  hidden: {
    y: "100%",
    transition: {
      duration: 1,
      ease: "easeInOut",
    },
  },
  visible: {
    y: 0,
    transition: {
      duration: 1,
      ease: "easeInOut",
    },
  },
  exit: {
    y: "100%",
    transition: {
      duration: 1,
      ease: "easeInOut",
    },
  },
};

const hamburgerIcon1 = {
  closed: {
    rotate: 0,
    transition: {
      duration: 0.5,
      ease: "easeInOut",
    },
  },

  opened: {
    rotate: 42,
    transition: {
      duration: 0.5,
      ease: "easeInOut",
    },
  },
};

const hamburgerIcon2 = {
  closed: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.5,
      ease: "easeInOut",
    },
  },

  opened: {
    opacity: 0,
    x: "100%",
    transition: {
      duration: 0.5,
      ease: "easeInOut",
    },
  },
};

const hamburgerIcon3 = {
  closed: {
    rotate: 0,
    transition: {
      duration: 0.5,
      ease: "easeInOut",
    },
  },

  opened: {
    rotate: -44,
    transition: {
      duration: 0.5,
      ease: "easeInOut",
    },
  },
};

const navLinksAnimation = {
  initial: {
    width: 0,
  },
  hover: {
    width: "fit-content",
  },
};

const Navbar = () => {
  const [nav, setNav] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState<number>(-1);
  const [shouldAutoPlay, setShouldAutoPlay] = useState(false);

  useEffect(() => {
    if (nav) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  }, [nav]);

  useEffect(() => {
    const handleResize = () => {
      setShouldAutoPlay(window.innerWidth >= 1024); // Adjust the breakpoint as needed
    };

    window.addEventListener("resize", handleResize);
    handleResize();

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleNav = () => {
    setNav(!nav);
  };

  const handleNavClose = () => {
    setNav(false);
  };
  // Handler for when the mouse enters an item
  const handleMouseEnter = (index: number): void => {
    setHoveredIndex(index);
  };

  // Handler for when the mouse leaves an item
  const handleMouseLeave = (): void => {
    setHoveredIndex(-1); // Reset to indicate no hover
  };

  return (
    <nav>
      <div
        className={`relative mix-blend-difference text-white ${
          nav ? "z-40" : "z-20"
        }`}
      >
        <div className="fixed top-[48px] left-0 px-8 md:px-16 lg:px-28">
          <Link
            href="/"
            onClick={handleNavClose}
            className="text-4xl uppercase select-none"
          >
            N
          </Link>
        </div>
        <div className="fixed top-[55px] right-0 px-8 md:px-16 lg:px-28 select-none">
          <div className=" flex gap-10">
            {!nav && (
              <Link
                href="/contact"
                className=" flex gap-2 group items-center lg:hover:scale-110 transition-all duration-300"
              >
                <span className="text-normal lg:text-xl uppercase transition-all duration-300">
                  contact us
                </span>

                <HiArrowUpRight
                  size={25}
                  className=" hidden lg:block group-hover:-rotate-45 transition-all duration-300"
                />
                <HiArrowUpRight size={16} className="lg:hidden" />
              </Link>
            )}
            <button onClick={handleNav} className="flex flex-col gap-2">
              <motion.div
                variants={hamburgerIcon1}
                animate={nav ? "opened" : "closed"}
                className="w-8 h-[3px] rounded-md origin-left bg-white"
              />

              <motion.div
                variants={hamburgerIcon2}
                animate={nav ? "opened" : "closed"}
                className="w-8 h-[3px] rounded-md bg-white"
              />
              <motion.div
                variants={hamburgerIcon3}
                animate={nav ? "opened" : "closed"}
                className="w-8 h-[3px] rounded-md origin-left bg-white"
              />
            </button>
          </div>
        </div>
      </div>
      <div className="relative">
        <AnimatePresence>
          {nav && (
            <motion.div
              variants={navMenu}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="w-full h-screen bg-black z-30 fixed text-white text-2xl lg:text-4xl xl:text-6xl 2xl:text-8xl "
            >
              <div className="absolute top-0 left-0 right-0 bottom-0 bg-black/70 z-10 hidden lg:block" />
              <div className=" group hidden lg:flex justify-center items-center w-full h-screen gap-16 lg:gap-44 2xl:gap-56">
                {links.map((link, index) => (
                  <motion.div
                    variants={navLinksAnimation}
                    key={index}
                    animate={hoveredIndex === index ? "hover" : "initial"}
                    className=" relative z-50 group-hover:opacity-100"
                  >
                    <Link
                      href={link.url}
                      key={index}
                      onMouseEnter={() => handleMouseEnter(index)}
                      onMouseLeave={handleMouseLeave}
                      onClick={handleNavClose}
                      className=" hidden lg:block"
                      style={{
                        cursor: "pointer",
                      }}
                    >
                      {hoveredIndex === index ? link.title : link.title[0]}
                    </Link>
                  </motion.div>
                ))}
                <div className="absolute top-0 left-0 right-0 bottom-0 opacity-0 group-hover:opacity-100 hidden lg:block">
                  <video
                    className={` w-auto min-w-full min-h-full max-w-none object-cover object-center ${
                      shouldAutoPlay ? "auto-play" : ""
                    }`}
                    src="/videos/navbar.mp4"
                    autoPlay={shouldAutoPlay}
                    loop
                    muted
                    playsInline
                  ></video>
                </div>
              </div>
              <div className=" relative lg:hidden">
                <video
                  src="/videos/navbar.mp4"
                  loop
                  muted
                  playsInline
                  autoPlay
                  className=" w-full h-screen object-cover object-center"
                ></video>
                <div className=" absolute top-0 left-0 right-0 bottom-0 bg-black/70" />

                <div className=" absolute top-0 left-0 right-0 bottom-0 flex flex-col font-bold justify-center items-center z-50 px-8 md:px-16 text-5xl h-screen w-full gap-6 overflow-y-scroll overflow-x-hidden">
                  {links.map((link) => (
                    <Link
                      key={link.id}
                      href={link.url}
                      onClick={handleNavClose}
                      className=" md:first:mt-28 md:last:mb-16"
                    >
                      {link.title}
                    </Link>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </nav>
  );
};

export default Navbar;
