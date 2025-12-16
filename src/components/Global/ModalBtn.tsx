const ModalBtn = () => {
  return (
    <div
      className={`
          relative z-0 flex items-center gap-2 overflow-hidden rounded-lg border-[1px] 
          border-[#D91656] p-1 md:px-4 md:py-2 font-semibold
          uppercase text-[#D91656] bg-white/50 transition-all duration-500
          
          before:absolute before:inset-0
          before:-z-10 before:translate-x-[150%]
          before:translate-y-[150%] before:scale-[2.5]
          before:rounded-[100%] lg:before:bg-[#D91656]
          before:transition-transform before:duration-1000
          before:content-[""]
  
          lg:hover:scale-105 lg:hover:text-black
          hover:before:translate-x-[0%]
          hover:before:translate-y-[0%]
          lg:active:scale-95`}
    >
      <span className=" text-sm 2xl:text-base">Click me</span>
    </div>
  );
};

export default ModalBtn;
