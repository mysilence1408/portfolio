import ScienceBottom from "@/components/Science/ScienceBottom";
import ScienceEnd from "@/components/Science/ScienceEnd";
import ScienceHero from "@/components/Science/ScienceHero";
import ScienceScroll from "@/components/Science/ScienceScroll";
import ScienceTop from "@/components/Science/ScienceTop";
import { Metadata } from "next";
import React from "react";

export const metadata: Metadata = {
  title: "Science",
  description:
    "Explore the fascinating world of science through articles, research, and insights that illuminate the wonders of the universe. Delve into various fields, from biology to physics, and uncover the latest discoveries that shape our understanding of life and the cosmos.",
};

const page = () => {
  return (
    <div>
      <ScienceHero />
      <ScienceScroll />
      <ScienceTop />
      <ScienceBottom />
      <ScienceEnd />
    </div>
  );
};

export default page;
