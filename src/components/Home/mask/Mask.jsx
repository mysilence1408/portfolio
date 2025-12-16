"use client";
import styles from "./page.module.scss";
import { useState } from "react";
import { motion } from "framer-motion";
import useMousePosition from "@/app/utils/useMousePosition";

export default function Mask() {
  const [isHovered, setIsHovered] = useState(false);
  const { x, y } = useMousePosition();
  const size = isHovered ? 400 : 40;

  return (
    <main className={styles.main}>
      <motion.div
        className={`${styles.mask} text-3xl lg:text-[64px] px-8 md:px-16 lg:px-28`}
        animate={{
          WebkitMaskPosition: `${x - size / 2}px ${y - size / 2}px`,
          WebkitMaskSize: `${size}px`,
        }}
        transition={{ type: "tween", ease: "backOut", duration: 0.5 }}
      >
        <p
          onMouseEnter={() => {
            setIsHovered(true);
          }}
          onMouseLeave={() => {
            setIsHovered(false);
          }}
          className="select-none text-center lg:text-left font-bold lg:font-normal"
        >
          Entrepreneur and creator with a passion for innovation, art, and ideas
          that inspire and empower people.
        </p>
      </motion.div>

      <div
        className={`${styles.body} text-2xl md:text-3xl lg:text-[54px] 2xl:text-[59px] `}
      >
        <p className=" text-center hidden lg:block select-none px-8 md:px-16 lg:px-28">
          Hover over me to{" "}
          <motion.span
            initial={{ color: "hsl(340, 82%, 47%)" }}
            animate={{
              color: ["hsl(340, 82%, 47%)", "hsl(240, 100%, 50%)"],
              transition: {
                duration: 4,
                ease: "linear",
                repeat: Infinity,
                repeatType: "mirror",
              },
            }}
          >
            see more
          </motion.span>
          !
        </p>
      </div>
    </main>
  );
}
