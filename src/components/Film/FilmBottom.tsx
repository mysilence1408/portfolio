import { filmData } from "./data";

const FilmBottom = () => {
  return (
    <div className="px-8 md:px-16 lg:px-28 py-52">
      <div className="max-w-7xl m-auto ">
        <h3 className=" text-4xl xl:text-5xl 2xl:text-6xl text-white font-bold uppercase text-center pb-8">
          A Cinematic Journey
        </h3>
        <div className="grid grid-cols-1 gap-16">
          {filmData.map((item) => (
            <div key={item.id}>
              <iframe
                width="100%"
                className=" h-[300px] lg:h-[550px] clear-start rounded-lg"
                src={item.url}
                title="YouTube video player"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              ></iframe>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FilmBottom;
