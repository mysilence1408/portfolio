"use client";
import React, { useEffect, useState } from "react";
import { GalleryData } from "./data";
import styles from "./styles.module.css";
import { RxCross2 } from "react-icons/rx";
import { AnimatePresence, motion } from "framer-motion";

const PhotoBottom = () => {
  const [displayedImages, setDisplayedImages] = useState(3);
  const [slideNumber, setSlideNumber] = useState(0);
  const [openModal, setOpenModal] = useState(false);

  const handleOpenModal = (index: number) => {
    setSlideNumber(index);
    setOpenModal(true);
  };

  const handleCloseModal = () => {
    setOpenModal(false);
  };

  const prevSlide = () => {
    slideNumber === 0
      ? setSlideNumber(GalleryData.length - 1)
      : setSlideNumber(slideNumber - 1);
  };

  const nextSlide = () => {
    slideNumber + 1 === GalleryData.length
      ? setSlideNumber(0)
      : setSlideNumber(slideNumber + 1);
  };

  const showMoreImages = () => {
    if (displayedImages < GalleryData.length) {
      setDisplayedImages(displayedImages + 3);
    }
  };

  const showLessImages = () => {
    if (displayedImages > 3) {
      setDisplayedImages(displayedImages - 3);
    }
  };

  useEffect(() => {
    if (openModal) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  }, [openModal]);

  useEffect(() => {
    const originalOverflow = document.body.style.overflow;

    return () => {
      document.body.style.overflow = originalOverflow || "";
    };
  }, []);

  return (
    <div className=" px-8 md:px-16 lg:px-28 py-52">
      <h3 className=" text-4xl xl:text-5xl 2xl:text-6xl text-white font-bold uppercase text-center pb-8">
        Gallery
      </h3>
      <div>
        <AnimatePresence>
          {openModal && (
            <div
              data-lenis-prevent="true"
              className="fixed top-0 left-0 right-0 bottom-0 z-[999] bg-black flex items-center justify-center w-full h-full"
            >
              <button
                className=" fixed top-[20px] right-[20px] z-[9999] text-white lg:opacity-60 lg:hover:opacity-100 transition duration-300 ease-in-out"
                onClick={handleCloseModal}
              >
                <RxCross2 size={30} />
              </button>
              <button
                className={` fixed top-[50%] translate-y-[-50%] left-[40px] z-[9999] text-white select-none  ${
                  slideNumber === 0
                    ? "cursor-not-allowed opacity-60"
                    : "lg:hover:opacity-100 transition duration-300 ease-in-out"
                }`}
                onClick={prevSlide}
                disabled={slideNumber === 0}
              >
                Previous
              </button>
              <button
                className={` fixed top-[50%] translate-y-[-50%] right-[40px] z-[9999] text-white select-none  ${
                  slideNumber === GalleryData.length - 1
                    ? "cursor-not-allowed opacity-60"
                    : " lg:hover:opacity-100 transition duration-300 ease-in-out"
                }`}
                onClick={nextSlide}
                disabled={slideNumber === GalleryData.length - 1}
              >
                Next
              </button>

              <motion.div
                initial={{ scale: 0.9 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0.9 }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
                className={styles.fullscreenImage}
              >
                <img
                  src={GalleryData[slideNumber].image}
                  alt="..."
                  className=" object-cover"
                />
              </motion.div>
            </div>
          )}
        </AnimatePresence>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {GalleryData &&
            GalleryData.slice(0, displayedImages).map((slide, index) => {
              return (
                <div
                  key={index}
                  className="cursor-zoom-in w-full"
                  onClick={() => handleOpenModal(index)}
                >
                  <img
                    src={slide.image}
                    alt="..."
                    className="lg:hover:opacity-[0.8] transition duration-300 ease-in-out w-full h-[350px] 2xl:h-[560px] object-cover object-top md:object-center lg:object-top"
                  />
                </div>
              );
            })}
        </div>
        <div className="mt-4 flex justify-center font-semibold gap-4">
          {displayedImages > 3 && (
            <button
              className="text-white font-medium px-3 py-2 text-sm 2xl:text-base rounded-md overflow-hidden relative transition-transform lg:hover:scale-105 lg:active:scale-95 duration-300 ease-in-out"
              onClick={showLessImages}
            >
              <span className="relative z-10">Show Less</span>
              <motion.div
                initial={{ left: 0 }}
                animate={{ left: "-300%" }}
                transition={{
                  repeat: Infinity,
                  repeatType: "mirror",
                  duration: 4,
                  ease: "linear",
                }}
                className="bg-[linear-gradient(to_right,#821131,#C7253E,#D91656,#EE66A6,#FF7777)] absolute z-0 inset-0 w-[400%]"
              ></motion.div>
            </button>
          )}
          {displayedImages < GalleryData.length && (
            <button
              className="text-white font-medium px-3 py-2 text-sm 2xl:text-base rounded-md overflow-hidden relative transition-transform lg:hover:scale-105 lg:active:scale-95 duration-300 ease-in-out"
              onClick={showMoreImages}
            >
              <span className="relative z-10">Show More</span>
              <motion.div
                initial={{ left: 0 }}
                animate={{ left: "-300%" }}
                transition={{
                  repeat: Infinity,
                  repeatType: "mirror",
                  duration: 4,
                  ease: "linear",
                }}
                className="bg-[linear-gradient(to_right,#0B2F9F,#4F75FF,#00CCDD,#3795BD,#5BBCFF)] absolute z-0 inset-0 w-[400%]"
              ></motion.div>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default PhotoBottom;
