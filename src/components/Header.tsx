import { useState } from "react";
import { CheckCircle2, Stars, Menu, X } from "lucide-react";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="flex justify-between items-center px-4 sm:px-8 md:px-10 py-4 sm:py-5 relative z-[9999] bg-transparent">
      <h2 className="text-white font-semibold text-lg flex gap-1 items-center z-20">
        <CheckCircle2 className="fill-white stroke-[#1359d1] size-[32px] sm:size-[36px] md:size-[40px]" />
        Zahid
      </h2>
      {/* Hamburger menu for mobile */}
      <button
        className="md:hidden z-20 p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-white"
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? "Close menu" : "Open menu"}
      >
        {open ? <X className="text-white size-7" /> : <Menu className="text-white size-7" />}
      </button>
      {/* Desktop nav */}
      <nav className="hidden md:flex text-white/80 text-sm font-medium gap-5 items-center">
        <a href="#" className="flex items-center gap-[4px]">
          Products <Stars className="size-[14px] text-[#fef24e]" />
        </a>
        <a href="#p">Pricing</a>
        <a href="#">Intergration</a>
        <a href="#">Resources</a>
      </nav>
      <div className="hidden md:flex gap-3">
        <button className="text-sm font-medium bg-white text-foreground/80 px-5 py-2 rounded-full shadow-lg">
          Sign In
        </button>
        <button className="text-sm font-medium bg-[#fef24e] text-foreground/80 px-5 py-2 rounded-full shadow-lg">
          Get Access
        </button>
      </div>
      {/* Mobile menu */}
      {open && (
        <div className="fixed inset-0 bg-[#1359d1]/95 flex flex-col items-center justify-center gap-8 md:hidden transition-all">
          <nav className="flex flex-col gap-6 text-white text-lg font-medium items-center">
            <a
              href="#"
              className="flex items-center gap-2"
              onClick={() => setOpen(false)}
            >
              Products <Stars className="size-[18px] text-[#fef24e]" />
            </a>
            <a href="#p" onClick={() => setOpen(false)}>
              Pricing
            </a>
            <a href="#" onClick={() => setOpen(false)}>
              Intergration
            </a>
            <a href="#" onClick={() => setOpen(false)}>
              Resources
            </a>
          </nav>
          <div className="flex flex-col gap-3 w-full px-8">
            <button className="text-base font-medium bg-white text-foreground/80 px-5 py-2 rounded-full shadow-lg w-full">
              Sign In
            </button>
            <button className="text-base font-medium bg-[#fef24e] text-foreground/80 px-5 py-2 rounded-full shadow-lg w-full">
              Get Access
            </button>
          </div>
        </div>
      )}
    </header>
  );
}