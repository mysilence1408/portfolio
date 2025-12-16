import StoryHero from "@/components/Story/StoryHero";
import StoryBottom from "@/components/Story/StoryBottom";
import { Metadata } from "next";
import React from "react";
import StoryTop from "@/components/Story/StoryTop";

export const metadata: Metadata = {
  title: "Story",
  description:
    "Dive into a collection of engaging short stories that weave imagination and insight. Each tale offers a unique perspective. Read more!",
};

const page = () => {
  return (
    <div>
      <StoryHero />
      <StoryTop />
      <StoryBottom />
    </div>
  );
};

export default page;
