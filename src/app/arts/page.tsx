import React from "react";
import ArtsParallax from "@/components/Arts/ArtsParallax";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Arts",
  description:
    "Explore the world of arts, showcasing diverse creative expressions across various mediums. From visual arts to performance, discover inspiring works that ignite imagination and evoke emotion. Dive into the artistic journey!",
};

const page = () => {
  return (
    <div>
      <ArtsParallax />
    </div>
  );
};

export default page;
