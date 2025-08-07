import Animation from "./Animation";

export default function HeroSection() {
  return (
    <section className=" relative text-white flex flex-col lg:flex-row justify-between items-center py-10 sm:py-20 px-5 sm:px-10 lg:px-20 gap-20">
      <div className="space-y-[20px] flex flex-col items-center lg:items-start">
        <h1 className="font-hero text-center lg:text-start text-[100px] font-bold tracking-wider leading-[0.9] relative ">
          <span className="relative z-[1] text-transparent bg-gradient-to-b from-white to-white  bg-clip-text">
            All fonts you will ever need
          </span>
          <div className="size-[50px] rounded-full bg-blue-00 absolute top-0 "></div>
        </h1>
        <button className="text-lg font-bold tracking-wider font-hero bg-[#fef24e] text-foreground/80 px-5 py-2 rounded-full shadow-lg cursor-pointer">
         Browse Fonts
        </button>
      </div>
      <div className= " bg-gradient-to-r from-[#fef24e]/20 to-[#fef24e]/30 size-[400px] blur-3xl rounded-full opacity-[0.5] absolute top-[-100px] left-[-100px] backdrop-blur-2xl"></div>
      <Animation />
    </section>
  );
}
