import PhotoBottom from "@/components/Photography/PhotoBottom";
import { PhotoHero } from "@/components/Photography/PhotoHero";
import PhotoTop from "@/components/Photography/PhotoTop";
import { Metadata } from "next";
import React from "react";

export const metadata: Metadata = {
  title: "Photography",
  description:
    "Explore stunning photography that captures the beauty of everyday moments and landscapes. Each image tells a unique story. View the gallery!",
};

const page = () => {
  return (
    <div>
      <PhotoHero />
      <PhotoTop />
      <PhotoBottom />
    </div>
  );
};

export default page;
