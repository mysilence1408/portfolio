import React from "react";
import PoetryHero from "@/components/Poetry/PoetryHero";
import { Metadata } from "next";
import PoetryTop from "@/components/Poetry/PoetryTop";
import PoetryBottom from "@/components/Poetry/PoetryBottom";

export const metadata: Metadata = {
  title: "Poetry",
  description:
    "Immerse yourself in thought-provoking poetry that explores deep emotions and themes. Experience the power of words. Read and reflect!",
};
const page = () => {
  return (
    <div>
      <PoetryHero />
      <PoetryTop />
      <PoetryBottom />
    </div>
  );
};

export default page;
