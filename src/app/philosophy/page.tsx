import React from "react";
import { Metadata } from "next";
import PhilosophyHero from "@/components/Philosophy/PhilosophyHero";
import PhilosophyTop from "@/components/Philosophy/PhilosophyTop";
import PhilosophyBottom from "@/components/Philosophy/PhilosophyBottom";

export const metadata: Metadata = {
  title: "Philosophy",
  description:
    "Delve into the world of philosophy with thought-provoking ideas and diverse perspectives. Explore topics that challenge conventional thinking, inspire reflection, and foster a deeper understanding of life and existence. Join the conversation!",
};

const page = () => {
  return (
    <div>
      <PhilosophyHero />
      <PhilosophyTop />
      <PhilosophyBottom />
    </div>
  );
};

export default page;
