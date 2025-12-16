"use client";
import React, { useEffect, useState } from "react";
import { EnglishPoemsData, PersianPoemsData } from "./data";
import { RxCross2 } from "react-icons/rx";
import { AnimatePresence, motion } from "framer-motion";
import ModalBtn from "../Global/ModalBtn";

const PoetryBottom = () => {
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
      <div className="px-8 md:px-16 lg:px-28 pt-52 last:pb-52">
        <h1 className="text-4xl xl:text-5xl 2xl:text-6xl text-white font-bold uppercase text-center">
          Poem | شعر
        </h1>
        <div className=" flex justify-center gap-4 my-16 text-white">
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
              {EnglishPoemsData.map((poem) => (
                <div key={poem.id} className=" relative group">
                  <img
                    src={poem.image}
                    alt={poem.title}
                    className="object-cover object-center"
                  />

                  <PoetryModal
                    poemTitle={poem.title}
                    poem={poem.poem}
                    lineDirection="ltr"
                    link={poem.link}
                    hideShow="flex"
                  />
                </div>
              ))}
            </>
          )}
          {showPersianStory && (
            <>
              {PersianPoemsData.map((poem) => (
                <div key={poem.id} className="relative group">
                  <img
                    src={poem.image}
                    alt={poem.title}
                    className="object-cover object-center"
                  />

                  <PoetryModal
                    poemTitle={poem.title}
                    poem={poem.poem}
                    lineDirection="rtl"
                    hideShow="none"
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

export default PoetryBottom;

const modalAnimation = {
  hidden: {
    x: "-100%",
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
    x: "-100%",
    transition: {
      duration: 1,
      ease: "easeInOut",
    },
  },
};

const PoetryModal = ({
  poemTitle,
  poem,
  lineDirection,
  link,
  hideShow,
}: {
  poemTitle: string;
  poem: any;
  lineDirection: String;
  link?: any;
  hideShow: any;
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
  type HiddenorVisible = "none" | "flex";
  return (
    <div>
      <button
        onClick={handleModalOpen}
        className=" text-white transition duration-1000 ease-in-out absolute left-0 bottom-[30%] right-0 w-fit mx-auto h-fit opacity-100 lg:opacity-0 lg:group-hover:opacity-100"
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
            className="fixed top-0 left-0 bottom-0 right-0 overflow-y-scroll z-50 modalScrollBar bg-cover bg-center"
            style={{ backgroundImage: "url(/images/iran_epic.png)" }}
          >
            <div
              className=" space-y-16 pt-16 px-8 md:px-16 lg:px-28"
              style={{ direction: lineDirection as Direction }}
            >
              <h6
                className=" text-white text-center text-4xl"
                style={{ textShadow: "0 10px 15px black" }}
              >
                {poemTitle}
              </h6>
              <p
                className=" text-white text-center lg:text-xl"
                style={{ textShadow: "0 10px 15px black" }}
              >
                {poem}
              </p>

              <a
                href={link}
                target="_blank"
                className="justify-center pb-10 "
                style={{ display: hideShow as HiddenorVisible }}
              >
                <button className=" border-2 border-white px-4 py-2 rounded-lg text-white lg:hover:bg-white lg:hover:text-black transition duration-300 ease-in-out">
                  Listen to the Music
                </button>
              </a>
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
