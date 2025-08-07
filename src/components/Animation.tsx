import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function Animation() {
  const [current, setCurrent] = useState(0);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const fonts = [
    {
      display: "Nunito",
      fontFamily: "'Nunito', sans-serif",
      text: "Smooth & Modern"
    },
    {
      display: "Roboto",
      fontFamily: "'Roboto', sans-serif",
      text: "Clean & Versatile"
    },
    {
      display: "Lora",
      fontFamily: "'Lora', serif",
      text: "Elegant & Classic"
    },
    {
      display: "Pacifico",
      fontFamily: "'Pacifico', cursive",
      text: "Handwritten Style"
    },
    {
      display: "Ringer",
      fontFamily: "'Ringer', sans-serif",
      text: "Custom Ringer Font"
    }
  ];

  // Auto-cycling logic
  useEffect(() => {
    startInterval();
    return () => clearIntervalIfExists();
    // eslint-disable-next-line
  }, []);

  // Helper to clear interval
  function clearIntervalIfExists() {
    if (intervalRef.current) clearInterval(intervalRef.current);
  }

  // Helper to start interval
  function startInterval() {
    clearIntervalIfExists();
    intervalRef.current = setInterval(() => {
      setCurrent((prev) => (prev + 1) % fonts.length);
    }, 4000);
  }

  // Button handlers
  const handlePrev = () => {
    clearIntervalIfExists();
    setCurrent((prev) => (prev - 1 + fonts.length) % fonts.length);
    setTimeout(() => startInterval(), 4000);
  };
  
  const handleNext = () => {
    clearIntervalIfExists();
    setCurrent((prev) => (prev + 1) % fonts.length);
    setTimeout(() => startInterval(), 4000);
  };

  const handleDotClick = (index: number) => {
    clearIntervalIfExists();
    setCurrent(index);
    setTimeout(() => startInterval(), 4000);
  };

  return (
    <div className="flex flex-col items-center gap-6 max-w-lg w-full">
      <div className="border border-white/20 w-full rounded-xl shadow-2xl shadow-[#fef24e]/10 overflow-hidden bg-black/50 backdrop-blur-lg">
        <div className="border-b border-white/20 py-3 px-4 bg-[#fef24e] text-foreground font-semibold flex justify-between items-center">
          <div className="flex gap-1">
            <div className="size-[17px] bg-black rounded-full"></div>
            <div className="size-[17px] bg-black rounded-full"></div>
            <div className="size-[17px] bg-black rounded-full"></div>
          </div>
          <h2 className="uppercase">{fonts[current].display}</h2>
        </div>
        <div className="flex items-center px-10 py-20">
          <h2 style={{ fontFamily: fonts[current].fontFamily }} className="text-5xl">{fonts[current].text}</h2>
        </div>
      </div>
      <div className="flex items-center gap-4">
        <button
          onClick={handlePrev}
          className="p-2 rounded-full bg-white/15 border border-white/10 text-white hover:bg-white/20 transition"
        >
          <ChevronLeft className="size-5" />
        </button>
        
        <div className="flex gap-2">
          {fonts.map((_, index) => (
            <button
              key={index}
              onClick={() => handleDotClick(index)}
              className={`size-2 rounded-full transition-all ${
                index === current 
                  ? 'bg-white' 
                  : 'bg-white/30 hover:bg-white/50'
              }`}
            />
          ))}
        </div>
        
        <button
          onClick={handleNext}
          className="p-2 rounded-full bg-white/15 border border-white/10 text-white hover:bg-white/20 transition"
        >
          <ChevronRight className="size-5" />
        </button>
      </div>
    </div>
  );
}
