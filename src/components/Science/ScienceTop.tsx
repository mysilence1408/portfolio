"use client";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import Bulb from "/public/images/bulb.png";
import { useRef } from "react";

const ScienceTop = () => {
  const container = useRef(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start end", "start start"],
  });

  const rounded = useTransform(scrollYProgress, [0, 1], ["100%", "0%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.2, 1]);
  const opacity = useTransform(scrollYProgress, [0, 1], [0, 1]);
  return (
    <motion.div
      ref={container}
      style={{
        borderRadius: rounded,
        scale: scale,
        opacity: opacity,
      }}
      className="px-8 md:px-16 lg:px-28 py-16 bg-white mt-16 lg:mt-52 overflow-hidden place-content-center mx-auto h-auto w-full"
    >
      <div className="flex flex-col lg:flex-row gap-8 items-start">
        <div>
          <Image src={Bulb} alt="Bulb" className="object-cover object-center" />
        </div>
        <div className="max-w-5xl mx-auto text-white space-y-8">
          <div className=" bg-black rounded-lg p-8">
            <h6 className=" text-text-white text-2xl 2xl:text-4xl pb-4">
              Science
            </h6>
            <div className=" text-white 2xl:text-lg">
              <p>
                My research began with a dual PhD degree from Vrije Universiteit
                Amsterdam and the University of Verona, where I investigated how
                we detect and select sounds, distil information, and use it to
                perform appropriate actions in our environment. I focused on the
                interplay between sound perception and motor behaviour,
                exploring how changes to cognitive contexts or motor systems
                could influence each other. I demonstrated how emotional sounds
                can affect the excitability and asymmetry of the motor cortex,
                how harmony in music can influence the production of
                synchronised movement, and how observational gestures activate
                brain areas responsible for language production. Additionally, I
                suggested movement and perceptual strategies to intercept sound
                sources and explored the neural underpinnings of audiovisual and
                audiomotor speech integration. Throughout my PhD, I published
                seven articles on these topics.
              </p>
              <br />
              <p>
                During a brief postdoc at the University of Helsinki, I explored
                the intricate relationship between language production and brain
                activity in movement areas. This research revealed how muscle
                contractions, such as those in the mouth and legs, not only
                facilitated their corresponding motor areas but also activated
                remote areas of the cortex, such as the hand areas, suggesting a
                broader network of motor control that extends beyond localised
                muscle actions.
              </p>
              <br />
              <p>
                At the Université de Montréal, I was affiliated with BRAMS
                {
                  " (International Laboratory for Brain, Music and Sound Research)"
                }
                , where I developed a theoretical and computational framework to
                analyse structured patterns of durations, such as musical and
                speech rhythms. I employed electroencephalograms to study brain
                activity in musicians, musical prodigies, and non-musicians
                while they listened to music and speech, and conducted acoustic
                analyses to assess singing abilities.
              </p>
              <br />
              <p>
                Despite my contributions, I faced significant challenges in
                academia, prompting me to shift my focus toward real-world
                problems and entrepreneurship.
              </p>
              <br />
              <p>
                Currently, my scientific research spans multiple fields for
                AAVAA, including neuroscience, audio and signal processing, and
                material science. I have invented various technologies and filed
                numerous patents. Additionally, I am involved in several stealth
                projects related to AI, covering areas such as medical imaging,
                computer vision, natural language processing, and psychology.
              </p>
              <br />
              <p>
                In addition to my contributions to science through research, I
                also review scientific and industrial initiatives for the
                Canadian government and its partners, including MEDTEQ+.
              </p>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default ScienceTop;
