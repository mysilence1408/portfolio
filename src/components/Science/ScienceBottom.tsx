import Link from "next/link";
import React from "react";
import { TfiArrowRight } from "react-icons/tfi";
import { articleData } from "./data";

const ScienceBottom = () => {
  return (
    <div className=" pt-52 relative z-10 px-8 md:px-16 lg:px-28">
      <h1 className=" text-4xl xl:text-5xl 2xl:text-6xl text-center text-white font-bold uppercase pb-8">
        Articles
      </h1>
      <div className=" flex flex-col gap-16 lg:gap-28 ">
        {articleData.map((data) => (
          <Link
            key={data.id}
            href={data.link}
            target="_blank"
            className=" flex flex-col lg:flex-row items-center text-black bg-white group rounded-lg h-auto w-full py-8 px-16"
          >
            <div className="pb-8 lg:pb-0 text-zinc-500 lg:w-[5%] text-sm 2xl:text-base">
              {data.author}
            </div>
            <hr
              className=" min-w-36 rotate-90 hidden lg:block"
              style={{ backgroundColor: "black", height: "1px", border: 0 }}
            />
            <div className="space-y-8 lg:w-[90%]">
              <h3 className="text-2xl 2xl:text-3xl uppercase">{data.title}</h3>
              <div className=" text-zinc-500 line-clamp-2">
                {data.description}
              </div>
            </div>
            <div className=" pl-10 pt-8 lg:pt-0 self-end lg:self-center lg:w-[5%]">
              <TfiArrowRight
                size={30}
                className=" lg:group-hover:text-[#D91656] lg:group-hover:translate-x-2 transition duration-300 ease-in-out"
              />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default ScienceBottom;
