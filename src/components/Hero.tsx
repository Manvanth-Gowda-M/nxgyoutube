import { motion } from 'motion/react';

export default function Hero() {
  return (
    <section className="relative h-[795px] flex items-center justify-center overflow-hidden scanlines">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-surface to-surface"></div>
        <img 
          alt="Hero background" 
          className="w-full h-full object-cover opacity-30 mix-blend-overlay" 
          src="https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=1920"
          referrerPolicy="no-referrer"
        />
      </div>
      
      <div className="relative z-10 text-center px-6 max-w-5xl">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-4 inline-block px-4 py-1 bg-primary-container/10 border border-primary/20 rounded-none"
        >
          <span className="font-space text-primary tracking-[0.3em] text-[10px] uppercase font-bold">Signal established // Channel 01</span>
        </motion.div>
        
        <motion.h1 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-bebas text-6xl md:text-9xl tracking-tighter leading-none text-white mb-6"
        >
          NEXT GEN CONTENT.<br/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary italic">UNLEASHED.</span>
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="font-rajdhani text-lg md:text-2xl text-on-surface-variant max-w-2xl mx-auto mb-10 font-medium"
        >
          Deep-diving into the architecture of future media. High-octane visuals, technical precision, and the kinetic pulse of digital storytelling.
        </motion.p>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="flex flex-col md:flex-row items-center justify-center gap-6"
        >
          <a 
            href="https://youtube.com/@nexgenxplorer" 
            target="_blank" 
            rel="noopener noreferrer"
            className="px-10 py-4 bg-primary-container text-black font-bebas text-2xl tracking-wide rounded-none hover:bg-primary transition-all active:scale-95 duration-150 shadow-[0_0_20px_rgba(255,122,47,0.3)]"
          >
            Explore Videos
          </a>
          <button className="px-10 py-4 border border-outline-variant/30 text-white font-bebas text-2xl tracking-wide rounded-none hover:bg-white/5 transition-all">
            Our Philosophy
          </button>
        </motion.div>
      </div>
    </section>
  );
}
