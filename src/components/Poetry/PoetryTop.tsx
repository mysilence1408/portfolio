import Image from "next/image";
import PersianDesign from "@/../public/images/persian_design.jpg";

const PoetryTop = () => {
  return (
    <div className=" bg-white pt-36 lg:pt-52 h-auto w-full flex flex-col">
      <div className="px-8 md:px-16 lg:px-28">
        <p className=" text-2xl lg:text-4xl font-bold pb-36 lg:pb-52">
          Poetry is my first and last love in art. I believe that every art
          form, when perfected, becomes a form of poetry, whether {"it’s"}{" "}
          music, photography, or storytelling. Most of the poems {"I’m"} sharing
          below were crafted in my younger years, capturing the essence of my
          emotions and dreams during that time. As I continue my artistic
          journey, I often weave poetry into my music, crafting lyrics that
          reflect my evolving experiences. I look forward to sharing more of my
          recent poems soon, as they emerge from this ever-deepening love for
          art.
        </p>
      </div>
      <main className=" relative h-[200vh]">
        <Section1 />
        <Section2 />
      </main>
    </div>
  );
};

const Section1 = () => {
  return (
    <div className="sticky top-0 h-screen">
      <Image
        src={PersianDesign}
        alt="PersianDesign"
        className="object-cover object-center w-full h-screen grayscale"
      />
    </div>
  );
};

const Section2 = () => {
  return (
    <div className="relative h-screen">
      <Image
        src={PersianDesign}
        alt="PersianDesign"
        className="object-cover object-center w-full h-screen"
      />
    </div>
  );
};

export default PoetryTop;
