import Image from "next/image";
import React from "react";
import Cassette from "@/../public/images/cassette.png";
const MusicIcon = () => {
  return (
    <div className=" flex justify-center items-center pb-52 h-auto w-full">
      <Image src={Cassette} alt="Cassette" className="rotate-90" />
    </div>
  );
};

export default MusicIcon;
