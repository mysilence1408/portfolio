"use client";
import React from "react";
import Double from "./double";
import { passionsData } from "./data";
import Image from "next/image";
import Link from "next/link";

const Passions = () => {
  return (
    <div>
      <h1 className="text-white text-4xl xl:text-5xl 2xl:text-6xl text-center font-bold uppercase pt-52 mb-8 lg:-mb-[4rem]  ">
        Passions
      </h1>
      <div className="hidden lg:block">
        <Double
          projects={[passionsData[0], passionsData[1]]}
          reversed={false}
        />
        <Double projects={[passionsData[2], passionsData[3]]} reversed={true} />
      </div>
      <div className="lg:hidden px-8 md:px-16 lg:px-28">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 place-items-center">
          {passionsData.map((item) => (
            <div key={item.name} className=" text-white flex flex-col gap-1">
              <Link href={item.url}>
                <Image
                  src={item.src}
                  alt="..."
                  width={400}
                  height={400}
                  className="mb-4"
                />
              </Link>
              <h3>{item.name}</h3>
              <p className="text-zinc-500">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Passions;
