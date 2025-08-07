export default function GridBackground() {
  return (
    <div className="absolute top-0 right-0 left-0 h-[70%]">
      <div className="grid grid-cols-13 relative">
        {Array.from({ length: 65 }).map((_, index) => (
          <div
            key={index}
            className="h-30 border border-r-0 border-white/20 shadow-inner shadow-white/5 hover:bg-white-white/10 transition-all duration-1000"
          ></div>
        ))}
        <div className="absolute inset-0 hero-grad"></div>
      </div>
    </div>
  );
} 