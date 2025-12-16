import MediaHero from "@/components/Media/MediaHero";
import MediaTop from "@/components/Media/MediaTop";
import { Metadata } from "next";
import React from "react";

export const metadata: Metadata = {
  title: "Media",
  description:
    "Explore our media page for the latest news, updates, and highlights. Discover press releases, interviews, and coverage that showcase our projects and initiatives. Stay connected and informed about our impact!",
};

const page = () => {
  return (
    <div>
      <MediaHero />
      <MediaTop />
    </div>
  );
};

export default page;
