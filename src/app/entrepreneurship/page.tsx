import React from "react";
import ZoomParallax from "@/components/Entrepreneurship/ZoomParallax";
import EntTop from "@/components/Entrepreneurship/EntTop";
import EntBottom from "@/components/Entrepreneurship/EntBottom";
import EntEnd from "@/components/Entrepreneurship/EntEnd";
import { Metadata } from "next";
import EntWebArticles from "@/components/Entrepreneurship/EntWebArticles";

export const metadata: Metadata = {
  title: "Entrepreneurship",
  description:
    "Discover insights and resources on entrepreneurship that inspire innovation and drive change. Explore strategies, success stories, and tools to help you navigate your entrepreneurial journey. Join us in creating a positive impact!",
};

const page = () => {
  return (
    <div>
      <EntTop />
      <ZoomParallax />
      <EntBottom />
      <EntEnd />
      <EntWebArticles />
    </div>
  );
};

export default page;
