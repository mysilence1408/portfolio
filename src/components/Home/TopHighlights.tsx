import { motion } from "framer-motion";
import Link from "next/link";
import { useState } from "react";
import { FiArrowLeft, FiArrowRight } from "react-icons/fi";
import useMeasure from "react-use-measure";
import { PostType } from "./data";
import { TopHighlightsData } from "./data";

const CARD_WIDTH = 350;
const MARGIN = 20;
const CARD_SIZE = CARD_WIDTH + MARGIN;

const BREAKPOINTS = {
  sm: 640,
  lg: 1024,
};

const TopHighlights = () => {
  const [ref, { width }] = useMeasure();
  const [offset, setOffset] = useState(0);

  const CARD_BUFFER =
    width > BREAKPOINTS.lg ? 3 : width > BREAKPOINTS.sm ? 2 : 1;

  const CAN_SHIFT_LEFT = offset < 0;

  const CAN_SHIFT_RIGHT =
    Math.abs(offset) < CARD_SIZE * (TopHighlightsData.length - CARD_BUFFER);

  const shiftLeft = () => {
    if (!CAN_SHIFT_LEFT) {
      return;
    }
    setOffset((pv) => (pv += CARD_SIZE));
  };

  const shiftRight = () => {
    if (!CAN_SHIFT_RIGHT) {
      return;
    }
    setOffset((pv) => (pv -= CARD_SIZE));
  };

  return (
    <section className="bg-[#D8D9DA] py-36 lg:py-52" ref={ref}>
      <div className="relative overflow-hidden py-4 px-8 md:px-16 lg:px-28">
        <div className="flex items-center justify-between">
          <h2 className="mb-8 text-4xl xl:text-5xl 2xl:text-6xl text-center text-black font-bold uppercase">
            Top Highlights
          </h2>

          <div className="flex items-center gap-2">
            <button
              className={`rounded-lg border-[1px] border-zinc-400 bg-white p-1.5 text-2xl transition-opacity ${
                CAN_SHIFT_LEFT ? "" : "opacity-30"
              }`}
              disabled={!CAN_SHIFT_LEFT}
              onClick={shiftLeft}
            >
              <FiArrowLeft />
            </button>
            <button
              className={`rounded-lg border-[1px] border-zinc-400 bg-white p-1.5 text-2xl transition-opacity ${
                CAN_SHIFT_RIGHT ? "" : "opacity-30"
              }`}
              disabled={!CAN_SHIFT_RIGHT}
              onClick={shiftRight}
            >
              <FiArrowRight />
            </button>
          </div>
        </div>
        <motion.div
          animate={{
            x: offset,
          }}
          transition={{
            ease: "easeInOut",
          }}
          className="flex"
        >
          {TopHighlightsData.map((post) => {
            return <Post key={post.id} {...post} />;
          })}
        </motion.div>
      </div>
    </section>
  );
};

const Post = ({ imgUrl, category, title, description, url }: PostType) => {
  return (
    <Link
      href={url}
      className="relative shrink-0 cursor-pointer transition-transform hover:-translate-y-1"
      style={{
        width: CARD_WIDTH,
        marginRight: MARGIN,
      }}
    >
      <img
        src={imgUrl}
        className="mb-3 h-[200px] w-full rounded-lg object-cover object-center"
        alt={title}
      />
      <span className="rounded-md border-[1px] border-zinc-500 px-1.5 py-1 text-xs uppercase text-zinc-500">
        {category}
      </span>
      <p className="mt-1.5 font-medium capitalize">{title}</p>
      <p className="text-sm text-zinc-500 capitalize">{description}</p>
    </Link>
  );
};

export default TopHighlights;
