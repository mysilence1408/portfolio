import FilmBottom from "@/components/Film/FilmBottom";
import FilmHero from "@/components/Film/FilmHero";
import FilmTop from "@/components/Film/FilmTop";
import { Metadata } from "next";
import React from "react";

export const metadata: Metadata = {
  title: "Film",
  description:
    "Explore captivating short films that blend storytelling and artistry. Watch unique narratives that inspire and entertain. Discover now!",
};

const page = () => {
  return (
    <div>
      <FilmHero />
      <FilmTop />
      <FilmBottom />
    </div>
  );
};

export default page;
