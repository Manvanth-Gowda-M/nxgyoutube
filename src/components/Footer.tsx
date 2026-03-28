import { PlayCircle, Share2, MessageSquare } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-neutral-950 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] w-full py-24 px-6 border-t border-orange-900/20">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-7xl mx-auto items-start">
        <div className="flex flex-col gap-6">
          <span className="text-4xl font-black text-white italic font-bebas">NEXTGENX</span>
          <p className="font-rajdhani text-on-surface-variant text-lg max-w-sm">
            The Kinetic Pulse of the digital frontier. Engineered for those who see beyond the pixels.
          </p>
          <div className="flex gap-4">
            <a className="w-10 h-10 flex items-center justify-center bg-surface-container text-white hover:text-orange-400 hover:tracking-widest transition-all" href="https://youtube.com/@nexgenxplorer" target="_blank" rel="noopener noreferrer">
              <PlayCircle className="w-5 h-5" />
            </a>
            <a className="w-10 h-10 flex items-center justify-center bg-surface-container text-white hover:text-orange-400 hover:tracking-widest transition-all" href="https://www.instagram.com/nextgenxplorer_nxg" target="_blank" rel="noopener noreferrer">
              <Share2 className="w-5 h-5" />
            </a>
            <a className="w-10 h-10 flex items-center justify-center bg-surface-container text-white hover:text-orange-400 hover:tracking-widest transition-all" href="https://www.linkedin.com/company/nextgenxplorer" target="_blank" rel="noopener noreferrer">
              <MessageSquare className="w-5 h-5" />
            </a>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-8">
          <div>
            <h4 className="font-bebas text-xl text-white mb-6 tracking-wider">NETWORK</h4>
            <ul className="font-rajdhani text-on-surface-variant space-y-4">
              <li><a className="hover:text-primary transition-colors" href="https://youtube.com/@nexgenxplorer" target="_blank" rel="noopener noreferrer">YouTube Main</a></li>
              <li><a className="hover:text-primary transition-colors" href="https://www.instagram.com/nextgenxplorer_nxg" target="_blank" rel="noopener noreferrer">Instagram Lab</a></li>
              <li><a className="hover:text-primary transition-colors" href="https://www.linkedin.com/company/nextgenxplorer" target="_blank" rel="noopener noreferrer">LinkedIn Connect</a></li>
              <li><a className="hover:text-primary transition-colors" href="https://play.google.com/store/apps/dev?id=8262374975871504599" target="_blank" rel="noopener noreferrer">Play Store</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bebas text-xl text-white mb-6 tracking-wider">ARCHIVE</h4>
            <ul className="font-rajdhani text-on-surface-variant space-y-4">
              <li><a className="hover:text-primary transition-colors" href="mailto:nxgextra@gmail.com">Contact Signal</a></li>
              <li><a className="hover:text-primary transition-colors" href="#">Engineering</a></li>
              <li><a className="hover:text-primary transition-colors" href="#">Documentaries</a></li>
              <li><a className="hover:text-primary transition-colors" href="#">Resources</a></li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-8">
          <h4 className="font-bebas text-xl text-white tracking-wider">ESTABLISH CONNECTION</h4>
          <div className="relative">
            <input 
              className="w-full bg-surface-container-low border border-outline-variant/30 text-white font-rajdhani p-4 focus:outline-none focus:border-secondary transition-all" 
              placeholder="ENCRYPTED EMAIL ADDRESS" 
              type="email"
            />
            <button className="absolute right-2 top-2 bottom-2 px-4 bg-primary text-black font-bebas text-xl">Join</button>
          </div>
          <div className="pulse-meter">
            <div className="pulse-meter-active"></div>
          </div>
          <p className="font-space text-[10px] text-on-surface-variant uppercase tracking-widest font-bold">Signal Health: Optimal // Node 04</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 mt-24 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
        <span className="font-space text-[10px] text-neutral-500 tracking-[0.3em] uppercase">© 2024 NEXTGENX. THE KINETIC PULSE.</span>
        <div className="flex gap-8 font-space text-[10px] text-neutral-500 tracking-[0.3em] uppercase">
          <a className="hover:text-white transition-colors" href="#">Privacy Policy</a>
          <a className="hover:text-white transition-colors" href="#">Terms of Signal</a>
          <a className="hover:text-white transition-colors" href="#">Cookies</a>
        </div>
      </div>
    </footer>
  );
}
