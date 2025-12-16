"use client";
import PreLoader from "@/components/Home/PreLoader";
import Hero from "@/components/Home/Hero";
import AboutMe from "@/components/Home/AboutMe";
import Passions from "@/components/Home/Passions";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import TopHighlights from "@/components/Home/TopHighlights";
import FeaturedWorks from "@/components/Home/FeaturedWorks";
import Selected from "@/components/Home/Selected";
import Mask from "@/components/Home/mask/Mask";

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (isLoading) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  }, [isLoading]);

  useEffect(() => {
    (async () => {
      setTimeout(() => {
        setIsLoading(false);
        window.scrollTo(0, 0);
      }, 5000);
    })();
  }, []);

  const containerUp = {
    hidden: {
      clipPath: "polygon(0% 0%,100% 0%,100% 100%, 0% 100%)",
    },
    show: {
      clipPath: "polygon(0% 0%,100% 0%,100% 0%, 0% 0%)",
      display: "none",
      transition: {
        delay: 4.4,
        duration: 0.6,
        ease: "easeInOut",
      },
    },
  };

  return (
    <>
      <AnimatePresence mode="wait">
        {isLoading && <PreLoader />}
      </AnimatePresence>
      <motion.div
        variants={containerUp}
        className=" bg-white fixed inset-0 z-20 mix-blend-exclusion"
        initial="hidden"
        animate="show"
      />
      <div>
        <Hero />
        <Mask />
        <AboutMe />
        <Passions />
        <FeaturedWorks />
        <Selected />
        <TopHighlights />
      </div>
    </>
  );
}
