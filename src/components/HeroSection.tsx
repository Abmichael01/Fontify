export default function HeroSection() {
  return (
    <section className="min-h-[80vh] h-auto relative text-white flex flex-col items-center py-16 sm:py-20 px-4">
      <div className="px-3 py-1.5 sm:px-4 sm:py-2 bg-white/10 text-xs sm:text-sm rounded-full text-white/80 font-semibold">
        Trusted by 100+ companies
      </div>
      <h2 className="text-center font-medium font-hero mt-8 sm:mt-[30px] leading-[1.2] text-6xl md:text-7xl lg:text-8xl">
        Starup payroll and <br className="hidden sm:block" /> compliance simplified
      </h2>
      <p className="text-center text-white/80 text-base sm:text-lg mt-4 sm:mt-5 max-w-md sm:max-w-xl md:max-w-2xl mx-auto">
        Increase savings, automate busy work, and make better decisions by
        managing payroll, HR, IT &amp; spend in one place.
      </p>
      <button className="text-xs sm:text-sm bg-[#fef24e] text-foreground/80 px-4 sm:px-5 py-2.5 sm:py-3 rounded-full shadow-lg mt-4 sm:mt-5 font-semibold">
        Start a free trial
      </button>
    </section>
  );
} 