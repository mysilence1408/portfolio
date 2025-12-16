import React from "react";
import Podcast from "@/../public/images/podcast.webp";
import Mic2 from "@/../public/images/mic.jpg";
const MediaHero = () => {
  return (
    <div className=" relative">
      <div className=" flex">
        <div
          className="h-screen w-1/2 lg:hover:w-3/4 bg-cover bg-center transition-all duration-1000 ease-in-out flex items-center justify-center overflow-hidden"
          style={{ backgroundImage: `url(${Mic2.src})` }}
        >
          <div className=" px-8 md:px-16 lg:px-28">
            <h1
              className=" text-3xl lg:text-6xl 2xl:text-7xl font-bold text-white uppercase"
              style={{ textShadow: "0 10px 15px black" }}
            >
              Talks
            </h1>
          </div>
        </div>
        <div
          className=" h-screen w-1/2 lg:hover:w-3/4 bg-cover bg-center transition-all duration-1000 ease-in-out flex items-center justify-center overflow-hidden"
          style={{ backgroundImage: `url(${Podcast.src})` }}
        >
          <div className=" px-8 md:px-16 lg:px-28">
            <h1
              className=" text-3xl lg:text-6xl 2xl:text-7xl font-bold text-white uppercase"
              style={{ textShadow: "0 10px 15px black" }}
            >
              Podcasts
            </h1>
          </div>
        </div>
      </div>
      <span
        className=" absolute top-0 left-0 right-0 bottom-0 w-fit h-fit m-auto text-white text-3xl lg:text-6xl 2xl:text-7xl font-bold"
        style={{ textShadow: "0 10px 15px black" }}
      >
        &
      </span>
    </div>
  );
};

export default MediaHero;
