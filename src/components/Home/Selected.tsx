import Link from "next/link";
import React from "react";
import { BsArrowRight } from "react-icons/bs";
import { ResearchData } from "./data";

const Selected = () => {
  return (
    <div className="px-8 md:px-16 lg:px-28 pb-16">
      <div className="flex flex-col gap-4">
        <h1 className="text-transparent bg-[linear-gradient(to_right,#8f14e6,#e614dc,#e61453,#e68414,#e6e614)] bg-clip-text text-4xl xl:text-5xl 2xl:text-6xl uppercase font-bold">
          selected articles
        </h1>
        <p className="text-white text-xl pb-8">
          Discovering {"Tomorrow's"} Solutions Today
        </p>
      </div>
      <div className=" grid grid-cols-1 lg:grid-cols-2 gap-8">
        {ResearchData.map((data) => (
          <Link
            href={data.url}
            key={data.id}
            target="_blank"
            className=" group"
          >
            <div className="h-full w-full p-8 border border-zinc-700 bg-gradient-to-br from-zinc-950 to-zinc-900 rounded-lg group flex flex-col gap-4 border-transparent lg:group-hover:border-white transition duration-100 ease-in-out ">
              <h6 className=" text-white font-bold text-xl line-clamp-2 uppercase">
                {data.title}
              </h6>
              <p className=" text-zinc-500 line-clamp-2">{data.description}</p>
            </div>
          </Link>
        ))}
      </div>
      <Link href="/entrepreneurship">
        <button className="group">
          <div className="flex items-center gap-2 rounded-full transition duration-300 mt-8 text-[#00FF9C] uppercase">
            <span>see more</span>
            <BsArrowRight
              size={18}
              className=" lg:group-hover:translate-x-2 transition-transform duration-300"
            />
          </div>
        </button>
      </Link>
    </div>
  );
};

export default Selected;
