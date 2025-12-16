"use client";
import { motion, useTransform, useScroll } from "framer-motion";
import { useRef } from "react";
import { CardType } from "./data";
import { PhilosopherData } from "./data";

const PhilosophyTop = () => {
  return (
    <div className=" pt-52">
      <div className=" flex flex-col md:gap-16 lg:gap-8">
        <div className=" text-white flex flex-col lg:flex-row items-start lg:items-center gap-8 lg:gap-16 px-8 md:px-16 lg:px-28">
          <h1 className="text-4xl xl:text-5xl 2xl:text-6xl uppercase font-bold">
            Where Wisdom <br /> Guides Life
          </h1>
          <p className="text-sm lg:text-lg 2xl:text-xl text-zinc-500">
            {"I'm"} passionate about everyday philosophy and how the pursuit of
            wisdom enhances personal growth and fulfilment.
          </p>
        </div>
        <div>
          <HorizontalScrollCarousel />
        </div>
      </div>
    </div>
  );
};

const HorizontalScrollCarousel = () => {
  const targetRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
  });

  const x = useTransform(scrollYProgress, [0, 1], ["1%", "-95%"]);

  return (
    <section ref={targetRef} className="relative h-[300vh] ">
      <div className="sticky top-0 flex h-screen items-center overflow-hidden">
        <motion.div style={{ x }} className="flex gap-4">
          {PhilosopherData.map((card) => {
            return <Card card={card} key={card.id} />;
          })}
        </motion.div>
      </div>
    </section>
  );
};

const Card = ({ card }: { card: CardType }) => {
  return (
    <div
      key={card.id}
      className="group relative w-[450px] h-[600px] md:h-[350px] lg:h-[550px] 2xl:w-[550px] 2xl:h-[700px] overflow-hidden"
    >
      <div
        style={{
          backgroundImage: `url(${card.image})`,
          backgroundSize: "cover",
          backgroundPosition: "top",
        }}
        className="absolute inset-0 z-0 "
      ></div>
      <div className="absolute bottom-5 left-0 right-0 z-10 grid place-content-center">
        <p className="bg-black/70 p-2 lg:p-4 text-2xl font-bold uppercase text-white backdrop-blur-lg">
          {card.name}
        </p>
      </div>
    </div>
  );
};

export default PhilosophyTop;
