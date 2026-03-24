import { useState } from "react";

function Header() {
  const [open, setOpen] = useState(false);

  return (
    /* 🖤 HEADER BAR */
    <header className="bg-black p-6 flex justify-between items-center border-b border-pink-500 relative">

      
      <h1 className="text-2xl text-pink-400 font-bold">
      𝓦𝓮𝓵𝓬𝓸𝓂𝓮
      </h1>

      
      <div
        onClick={() => setOpen(!open)}
        className="cursor-pointer relative w-16 h-14 hover:scale-110 transition duration-300"
      >

        
        <div className="w-14 h-12 bg-white rounded-full absolute left-1/2 -translate-x-1/2"></div>

        
        <div className="w-4 h-4 bg-white absolute top-0 left-1 rotate-[-20deg]"></div>
        <div className="w-4 h-4 bg-white absolute top-0 right-1 rotate-[20deg]"></div>

        
        <div className="w-4 h-4 bg-pink-500 absolute top-1 right-0 rounded-full"></div>

        
        <div className="w-1.5 h-1.5 bg-black absolute top-6 left-5 rounded-full"></div>
        <div className="w-1.5 h-1.5 bg-black absolute top-6 right-5 rounded-full"></div>

        
        <div className="w-2 h-1.5 bg-yellow-400 absolute top-7 left-1/2 -translate-x-1/2 rounded-full"></div>

        
        <div className="w-4 h-[2px] bg-black absolute top-7 left-0"></div>
        <div className="w-4 h-[2px] bg-black absolute top-9 left-0"></div>

        <div className="w-4 h-[2px] bg-black absolute top-7 right-0"></div>
        <div className="w-4 h-[2px] bg-black absolute top-9 right-0"></div>

      </div>

   
      {open && (
        <div className="absolute top-20 right-5 bg-pink-500 text-black p-4 rounded-xl shadow-lg space-y-2 animate-bounce">

          <p className="hover:text-white cursor-pointer">Home 💗</p>
          <p className="hover:text-white cursor-pointer">About 🎀</p>
          <p className="hover:text-white cursor-pointer">Menu 🍓</p>

        </div>
      )}
    </header>
  );
}

export default Header;