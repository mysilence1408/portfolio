import React from "react";
import { MediaData } from "./data";

const MediaTop = () => {
  return (
    <div className="px-8 md:px-16 lg:px-28 py-52">
      <div className=" flex flex-col gap-16">
        {MediaData.map((item) => (
          <div
            key={item.id}
            className=" flex flex-col lg:flex-row lg:row_reverse lg:items-center gap-8"
          >
            <div className="lg:w-1/3 space-y-3">
              <span className=" text-zinc-500">{item.date}</span>
              <p className=" text-white text-lg">{item.title}</p>
              <p className=" text-zinc-500">{item.location}</p>
            </div>
            <div className="lg:w-2/3">
              <iframe
                key={item.id}
                width="100%"
                className=" h-[250px] sm:h-[350px] md:h-[400px] 2xl:h-[600px] rounded-lg"
                src={item.url}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              ></iframe>
            </div>
            <div className=" lg:hidden">
              <hr className="h-[1px] bg-zinc-500 opacity-50 border-none" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MediaTop;
