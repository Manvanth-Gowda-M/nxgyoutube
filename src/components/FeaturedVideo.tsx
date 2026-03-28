import { useEffect, useState } from 'react';
import { Play, Loader2 } from 'lucide-react';
import { fetchFullChannelData, YouTubeVideo } from '../services/youtubeService';

export default function FeaturedVideo() {
  const [featured, setFeatured] = useState<YouTubeVideo | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadFeatured() {
      try {
        const data = await fetchFullChannelData();
        if (data.videos && data.videos.length > 0) {
          setFeatured(data.videos[0]);
        }
      } catch (error) {
        console.error("Failed to load featured video:", error);
      } finally {
        setLoading(false);
      }
    }
    loadFeatured();
  }, []);

  if (loading) {
    return (
      <section className="py-24 max-w-7xl mx-auto px-6 flex items-center justify-center">
        <Loader2 className="w-12 h-12 text-primary animate-spin" />
      </section>
    );
  }

  if (!featured) {
    return (
      <section className="py-24 max-w-7xl mx-auto px-6 text-center">
        <p className="font-space text-xs text-on-surface-variant uppercase tracking-widest">Main Signal Offline</p>
      </section>
    );
  }

  return (
    <section className="py-24 max-w-7xl mx-auto px-6">
      <div className="flex flex-col md:flex-row items-end justify-between mb-12 gap-6">
        <div className="max-w-xl">
          <h2 className="font-bebas text-5xl text-white mb-4">THE MAIN SIGNAL</h2>
          <div className="h-1 w-24 bg-primary mb-6"></div>
          <p className="font-rajdhani text-on-surface-variant text-xl">The definitive breakdown of next-generation cinematic techniques in digital media production.</p>
        </div>
        <div className="hidden md:block">
          <span className="font-space text-[10px] text-primary tracking-[0.4em] font-bold uppercase">LIVE NOW // 4K BROADCAST</span>
        </div>
      </div>

      <a 
        href={featured.url}
        target="_blank"
        rel="noopener noreferrer"
        className="relative group cursor-pointer block"
      >
        {/* Glow Border */}
        <div className="absolute -inset-1 bg-gradient-to-r from-primary via-secondary to-primary-container rounded-none blur opacity-25 group-hover:opacity-60 transition duration-1000"></div>
        
        <div className="relative aspect-video bg-black overflow-hidden">
          <img 
            alt={featured.title} 
            className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" 
            src={featured.thumbnail}
            onError={(e) => {
              const target = e.target as HTMLImageElement;
              if (target.src.includes('maxresdefault')) {
                target.src = target.src.replace('maxresdefault', 'hqdefault');
              }
            }}
            referrerPolicy="no-referrer"
          />
          
          <div className="absolute inset-0 flex items-center justify-center bg-black/40 group-hover:bg-black/10 transition-all">
            <div className="w-24 h-24 rounded-full border-4 border-white/20 flex items-center justify-center bg-primary/80 group-hover:scale-110 transition-transform shadow-[0_0_30px_rgba(255,145,89,0.5)]">
              <Play className="text-white w-12 h-12 fill-white translate-x-1" />
            </div>
          </div>

          {/* Video Meta Overlay */}
          <div className="absolute bottom-6 left-6 right-6 flex justify-between items-end pointer-events-none">
            <div>
              <h3 className="font-bebas text-3xl text-white tracking-tight uppercase">{featured.title}</h3>
              <p className="font-rajdhani text-sm text-on-surface-variant">Duration: {featured.duration} // Posted {featured.time}</p>
            </div>
            <div className="bg-neutral-900/80 backdrop-blur px-4 py-2 border border-white/10 hidden sm:block">
              <span className="font-space text-xs text-white uppercase">VIEWING DATA: {featured.views} REACH</span>
            </div>
          </div>
        </div>
      </a>
    </section>
  );
}
