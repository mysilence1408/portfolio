"use client";

import { motion, useAnimate } from "framer-motion";

const PreLoader = () => {
  const [scope] = useAnimate();

  const containerUp = {
    hidden: {
      clipPath: "polygon(0% 0%,100% 0%,100% 100%, 0% 100%)",
    },
    show: {
      clipPath: "polygon(0% 0%,100% 0%,100% 0%, 0% 0%)",
      display: "none",
      transition: {
        delay: 4,
        duration: 0.6,
        ease: "easeInOut",
      },
    },
  };

  const text = "Naeem Komeilipoor";
  return (
    <motion.div
      className=" bg-black h-screen w-screen fixed inset-0 flex items-center justify-center overflow-hidden z-50 cursor-none"
      variants={containerUp}
      initial="hidden"
      animate="show"
      ref={scope}
    >
      <div className="text-white">
        {text.split("").map((letter, index) => (
          <motion.span
            key={index}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 3, delay: index * 0.1, ease: "linear" }}
            className="text-4xl sm:text-5xl lg:text-7xl select-none font-extralight"
          >
            {letter}
          </motion.span>
        ))}
      </div>
    </motion.div>
  );
};

export default PreLoader;
