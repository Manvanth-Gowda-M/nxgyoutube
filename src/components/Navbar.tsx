import { Flame, Menu } from 'lucide-react';
import { motion } from 'motion/react';

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 w-full bg-neutral-950/60 backdrop-blur-xl border-b border-orange-500/10 shadow-[0_4px_30px_rgba(0,0,0,0.1)]">
      <div className="flex justify-between items-center px-6 h-16 max-w-screen-2xl mx-auto">
        <div className="flex items-center gap-2 group cursor-pointer">
          <Flame className="text-orange-500 w-8 h-8 fill-orange-500" />
          <span className="text-2xl font-black tracking-tighter text-white uppercase italic font-bebas">NEXTGENX</span>
        </div>
        
        <div className="hidden md:flex items-center space-x-8">
          <a className="text-orange-500 border-b-2 border-orange-500 pb-1 font-space tracking-widest text-[10px] uppercase font-bold" href="#">Home</a>
          <a className="text-neutral-400 hover:text-white transition-colors font-space tracking-widest text-[10px] uppercase" href="https://youtube.com/@nexgenxplorer" target="_blank" rel="noopener noreferrer">Explore</a>
          <a className="text-neutral-400 hover:text-white transition-colors font-space tracking-widest text-[10px] uppercase" href="https://www.instagram.com/nextgenxplorer_nxg" target="_blank" rel="noopener noreferrer">Trending</a>
          <a className="text-neutral-400 hover:text-white transition-colors font-space tracking-widest text-[10px] uppercase" href="https://play.google.com/store/apps/dev?id=8262374975871504599" target="_blank" rel="noopener noreferrer">Apps</a>
        </div>

        <button className="md:hidden text-white">
          <Menu className="w-6 h-6" />
        </button>
      </div>
      
      {/* Scroll Progress Simulation */}
      <div className="absolute bottom-0 left-0 w-full h-[2px] bg-neutral-800">
        <motion.div 
          initial={{ width: "0%" }}
          animate={{ width: "33%" }}
          className="h-full bg-orange-500 shadow-[0_0_10px_#fd8b00]"
        />
      </div>
    </nav>
  );
}
