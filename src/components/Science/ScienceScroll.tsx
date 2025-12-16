import Image from "next/image";
import React from "react";
import ScienceImg from "/public/images/me/img5.jpg";

const ScienceScroll = () => {
  return (
    <div className=" max-w-6xl mx-auto mt-52 px-8 md:px-16 lg:px-28">
      <div className=" flex flex-col gap-8 lg:gap-0 items-center">
        <div className=" lg:sticky lg:top-28 relative z-[5]">
          <Image
            src={ScienceImg}
            alt="science"
            className=" h-[650px] w-full 2xl:w-[500px] object-cover object-center grayscale"
          />
        </div>
        <div className="text-white lg:relative lg:-top-96 text-5xl lg:text-[11rem] 2xl:text-[15rem] text-center font-black uppercase">
          <span className="relative z-10">where</span> <span>science</span>
          <br />
          <span className="relative z-10">turns</span> <span>into</span>
          <br />
          <span className="relative z-10">practical</span>
          <br />
          <span>solutions</span>
        </div>
      </div>
    </div>
  );
};

export default ScienceScroll;
