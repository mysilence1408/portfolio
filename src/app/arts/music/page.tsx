import MusicBottom from "@/components/Music/MusicBottom";
import MusicHero from "@/components/Music/MusicHero";
import MusicIcon from "@/components/Music/MusicIcon";
import MusicTop from "@/components/Music/MusicTop";
import { Metadata } from "next";
import React from "react";

export const metadata: Metadata = {
  title: "Music",
  description:
    "Discover original music compositions that evoke emotion and creativity. Immerse yourself in unique melodies across diverse genres. Listen today!",
};

const page = () => {
  return (
    <div>
      <MusicHero />
      <MusicTop />
      <MusicBottom />
      <MusicIcon />
    </div>
  );
};

export default page;
