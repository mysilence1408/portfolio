"use client";
import React, { useEffect, useState } from "react";
import { EnglishStoryData, PersianStoryData } from "./data";
import { RxCross2 } from "react-icons/rx";
import { AnimatePresence, motion } from "framer-motion";
import ModalBtn from "../Global/ModalBtn";

const StoryBottom = () => {
  const [showPersianStory, setShowPersianStory] = useState(true);
  const [showEnglishStory, setShowEnglishStory] = useState(false);

  const handleShowPersianStory = () => {
    setShowPersianStory(true);
    setShowEnglishStory(false);
  };
  const handleShowEnglishStory = () => {
    setShowEnglishStory(true);
    setShowPersianStory(false);
  };
  return (
    <div>
      <div className="px-8 md:px-16 lg:px-28 py-52">
        <h1 className="text-4xl xl:text-5xl 2xl:text-6xl text-white font-bold uppercase text-center">
          Story | داستان
        </h1>
        <div className="flex justify-center gap-4 my-16 text-white">
          <button
            onClick={handleShowPersianStory}
            className={` border-[1px] border-white px-4 py-2 text-sm 2xl:text-base bg-zinc-800 transition duration-300 rounded-md ${
              showPersianStory
                ? "shadow-2xl shadow-white"
                : "shadow-none opacity-40"
            }`}
          >
            Persian
          </button>
          <button
            onClick={handleShowEnglishStory}
            className={` border-[1px] border-white px-4 py-2 text-sm 2xl:text-base bg-zinc-800 transition duration-300 rounded-md ${
              showEnglishStory
                ? "shadow-2xl shadow-white"
                : "shadow-none opacity-40"
            }`}
          >
            English
          </button>
        </div>
        <div className="grid grid-cols-1 max-w-5xl mx-auto gap-16">
          {showEnglishStory && (
            <>
              {EnglishStoryData.map((story) => (
                <div key={story.id} className=" relative group">
                  <img
                    src={story.image}
                    alt={story.title}
                    className="object-cover object-center"
                  />
                  <div className=" absolute top-0 left-0 right-0 bottom-0 bg-black/30" />

                  <div className=" absolute top-0 left-0 bottom-0 right-0 w-fit h-fit m-auto flex flex-col gap-4 justify-center opacity-100 lg:opacity-0 lg:group-hover:opacity-100 transition duration-1000 ease-in-out">
                    <h6
                      className=" text-xl md:text-4xl font-bold text-white mb-8 lg:mb-4"
                      style={{ textShadow: "0 10px 15px black" }}
                    >
                      {story.title}
                    </h6>
                  </div>

                  <StoryItem
                    plotTitle={story.title}
                    plot={story.plot}
                    lineDirection="ltr"
                  />
                </div>
              ))}
            </>
          )}
          {showPersianStory && (
            <>
              {PersianStoryData.map((story) => (
                <div key={story.id} className="relative group">
                  <img
                    src={story.image}
                    alt={story.title}
                    className="object-cover object-center"
                  />
                  <div className=" absolute top-0 left-0 right-0 bottom-0 bg-black/30" />

                  <div className=" absolute top-0 left-0 bottom-0 right-0 w-fit h-fit m-auto flex flex-col gap-4 justify-center opacity-100 lg:opacity-0 lg:group-hover:opacity-100 transition duration-1000 ease-in-out">
                    <h6
                      className=" text-xl lg:text-2xl 2xl:text-4xl font-bold text-white mb-8 lg:mb-4"
                      style={{ textShadow: "0 10px 15px black" }}
                    >
                      {story.title}
                    </h6>
                  </div>

                  <StoryItem
                    plotTitle={story.title}
                    plot={story.plot}
                    lineDirection="rtl"
                  />
                </div>
              ))}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default StoryBottom;

const modalAnimation = {
  hidden: {
    x: "100%",
    transition: {
      duration: 1,
      ease: "easeInOut",
    },
  },
  visible: {
    x: 0,
    transition: {
      duration: 1,
      ease: "easeInOut",
    },
  },
  exit: {
    x: "100%",
    transition: {
      duration: 1,
      ease: "easeInOut",
    },
  },
};

const StoryItem = ({
  plotTitle,
  plot,
  lineDirection,
}: {
  plotTitle: string;
  plot: any;
  lineDirection: String;
}) => {
  const [modalOpen, setModalOpen] = useState(false);
  const handleModalOpen = () => {
    setModalOpen(!modalOpen);
  };
  const handleModalClose = () => {
    setModalOpen(false);
  };

  useEffect(() => {
    if (modalOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  }, [modalOpen]);

  useEffect(() => {
    const originalOverflow = document.body.style.overflow;

    return () => {
      document.body.style.overflow = originalOverflow || "";
    };
  }, []);

  type Direction = "ltr" | "rtl";

  return (
    <div>
      <button
        onClick={handleModalOpen}
        className=" text-white transition duration-1000 ease-in-out absolute left-0 bottom-[30%] md:bottom-[35%] right-0 w-fit mx-auto h-fit opacity-100 lg:opacity-0 lg:group-hover:opacity-100"
      >
        <ModalBtn />
      </button>
      <AnimatePresence>
        {modalOpen && (
          <motion.div
            variants={modalAnimation}
            initial="hidden"
            animate="visible"
            exit="exit"
            data-lenis-prevent="true"
            className=" fixed top-0 left-0 bottom-0 right-0 overflow-y-scroll bg-[#1c1c1c] z-50 modalScrollBar"
          >
            <div
              className=" space-y-16 pt-16 px-8 md:px-16 lg:px-28"
              style={{ direction: lineDirection as Direction }}
            >
              <h6 className=" text-white text-center text-4xl">{plotTitle}</h6>
              <p className=" text-white pb-10 lg:text-xl">{plot}</p>
            </div>
            <button
              onClick={handleModalClose}
              className="fixed top-[20px] right-[20px] text-white lg:opacity-60 lg:hover:opacity-100 transition duration-300 ease-in-out"
            >
              <RxCross2 size={30} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
