import React from "react";
import Paragraph from "@/components/Home/Paragraph";

const paragraph =
  "I am an entrepreneur, engineer, and scientist specialising in neuroscience, artificial intelligence, and biomedical engineering. With a proven track record of managing successful academic and industrial projects, I leverage my diverse expertise to develop innovative solutions that address pressing challenges in healthcare and technology. My vision is to work on problems that empower humanity, focusing on projects that bridge the gap between science and practical applications." +
  "\n\n" +
  "In addition to my scientific endeavours, I have a deep passion for arts. I express my creativity through music, where I compose, produce, and sing my songs, as well as through poetry, short stories, photography, and filmmaking. These artistic expressions allow me to explore human experiences and share stories that hopefully resonate with others." +
  "\n\n" +
  "Philosophy, particularly practical philosophy, informs my approach to life and work. I am drawn to ideas that can be applied in real-world situations, helping individuals lead better and more flourishing lives.";

const AboutMe = () => {
  return (
    <main className="text-white px-8 md:px-16 lg:px-28">
      <div className="text-xl hidden lg:block white font-bold">
        <Paragraph paragraph={paragraph} />
      </div>
      <p className="lg:hidden whitespace-pre-line font-bold">{paragraph}</p>
    </main>
  );
};

export default AboutMe;
