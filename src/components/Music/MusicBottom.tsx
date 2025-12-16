"use client";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import { YoutubeLinks } from "./data";
import { RiArrowLeftDoubleLine, RiArrowRightDoubleLine } from "react-icons/ri";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";

const MusicBottom = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentVideoIndex, setCurrentVideoIndex] = useState(0);

  const handleVideoClick = (index: number) => {
    setIsPlaying(true);
    setCurrentVideoIndex(index);
  };

  useEffect(() => {
    if (isPlaying) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  }, [isPlaying]);

  useEffect(() => {
    const originalOverflow = document.body.style.overflow;

    return () => {
      document.body.style.overflow = originalOverflow || "";
    };
  }, []);

  const handleCloseOverlay = () => {
    setIsPlaying(false);
  };
  const slideLeft = () => {
    const slider = document.getElementById("slider") as HTMLElement;
    slider.scrollLeft = slider.scrollLeft - 700;
  };

  const slideRight = () => {
    const slider = document.getElementById("slider") as HTMLElement;
    slider.scrollLeft = slider.scrollLeft + 700;
  };
  return (
    <div
      className="px-8 relative md:px-16 lg:px-28 py-52 bg-cover bg-center h-auto "
      style={{
        backgroundImage: "url('/images/concert.jpg')",
      }}
    >
      <div className=" absolute top-0 left-0 right-0 bottom-0 backdrop-blur-sm" />
      <div className=" flex flex-col gap-8 relative z-10">
        <h1
          className=" text-center text-4xl xl:text-5xl 2xl:text-6xl text-white font-bold uppercase"
          style={{ textShadow: "0 10px 15px black" }}
        >
          Soundtracks of My Life
        </h1>
        <div className=" flex gap-4 items-center">
          <button
            className=" hidden lg:block text-white hover:text-[#D91656] transition duration-200 ease-in-out"
            onClick={slideLeft}
          >
            <RiArrowLeftDoubleLine size={60} />
          </button>
          <div className=" block lg:hidden">
            <IoIosArrowBack color="#fff" />
          </div>
          <div
            id="slider"
            className=" flex gap-4 overflow-x-scroll scroll whitespace-nowrap scroll-smooth no-scrollbar "
          >
            {YoutubeLinks.map((item, index) => (
              <Image
                key={index}
                src={item.image}
                alt="Video thumbnail"
                onClick={() => handleVideoClick(index)}
                width={700}
                height={700}
                className="object-cover cursor-pointer rounded-lg"
              />
            ))}
          </div>
          <button
            className=" hidden lg:block text-white hover:text-[#D91656] transition duration-200 ease-in-out"
            onClick={slideRight}
          >
            <RiArrowRightDoubleLine size={60} />
          </button>
          <div className=" block lg:hidden">
            <IoIosArrowForward color="#fff" />
          </div>
        </div>
      </div>
      {isPlaying && (
        <div
          data-lenis-prevent="true"
          className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50"
          onClick={handleCloseOverlay}
        >
          <div className="relative w-full max-w-7xl m-auto px-8 md:px-16 lg:px-28 2xl:px-16">
            <div className="aspect-w-16 aspect-h-9 overflow-hidden rounded-lg shadow-xl sm:shadow-none sm:rounded-lg sm:overflow-visible">
              <iframe
                width="100%"
                className="h-[300px] xl:h-[550px] 2xl:h-[700px]"
                src={YoutubeLinks[currentVideoIndex].url}
                title="YouTube video player"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              ></iframe>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MusicBottom;
