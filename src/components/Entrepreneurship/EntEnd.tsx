import Link from "next/link";
import React from "react";
import { GiLaurelsTrophy } from "react-icons/gi";
import { awardsData } from "./data";

const EntEnd = () => {
  return (
    <section className=" px-8 md:px-16 lg:px-28 pt-52">
      <div>
        <h1 className="text-4xl xl:text-5xl 2xl:text-6xl text-white font-bold uppercase text-center pb-8">
          Awards
        </h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {awardsData.map((data) => (
            <div
              key={data.id}
              className=" relative h-auto w-full overflow-hidden rounded-lg border border-zinc-700 bg-gradient-to-br from-zinc-950/50 to-zinc-900/80 p-8 flex flex-col justify-center items-center gap-10"
            >
              <GiLaurelsTrophy size={150} fill="white" className="lg:h-1/2" />
              <hr />
              <div className=" flex flex-col gap-6">
                <p className=" text-white lg:text-lg 2xl:text-xl lg:h-1/2 font-light text-center">
                  {data.title}
                </p>
                <Link
                  href={data.url}
                  target="_blank"
                  className="text-black bg-white rounded-md py-2 lg:py-[3px] text-center text-sm 2xl:text-base transition-transform lg:hover:scale-105 lg:active:scale-95 duration-300 ease-in-out"
                >
                  <button>Explore</button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EntEnd;
