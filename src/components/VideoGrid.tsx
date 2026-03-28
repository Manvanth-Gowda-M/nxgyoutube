import { useEffect, useState } from 'react';
import { MoreVertical, PlayCircle, Loader2 } from 'lucide-react';
import { fetchFullChannelData, YouTubeVideo } from '../services/youtubeService';

export default function VideoGrid() {
  const [videos, setVideos] = useState<YouTubeVideo[]>([]);
  const [loading, setLoading] = useState(true);

  const [error, setError] = useState(false);

  const loadVideos = async (force = false) => {
    setLoading(true);
    setError(false);
    try {
      const data = await fetchFullChannelData(force);
      if (data.videos && data.videos.length > 0) {
        setVideos(data.videos);
      } else {
        setError(true);
      }
    } catch (error) {
      console.error("Failed to load videos in VideoGrid:", error);
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadVideos();
  }, []);

  return (
    <section className="py-24 bg-surface-container">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-16">
          <h2 className="font-bebas text-5xl text-white">DATA ARCHIVE</h2>
          
          <div className="flex items-center gap-2 p-1 bg-black border border-outline-variant/20">
            {['All', 'Most Viewed', 'Recent'].map((tab) => (
              <button 
                key={tab}
                className={`px-6 py-2 font-bebas text-xl transition-all ${tab === 'All' ? 'bg-primary-container text-black' : 'text-on-surface-variant hover:text-white'}`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="flex flex-col items-center justify-center py-20 gap-4">
            <Loader2 className="w-12 h-12 text-primary animate-spin" />
            <p className="font-space text-xs tracking-widest text-on-surface-variant uppercase">Establishing Signal Connection...</p>
          </div>
        ) : error && videos.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 gap-6 text-center">
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
              <PlayCircle className="w-8 h-8 text-primary opacity-50" />
            </div>
            <div>
              <h3 className="font-bebas text-3xl text-white mb-2">SIGNAL INTERRUPTED</h3>
              <p className="font-rajdhani text-on-surface-variant max-w-md">We couldn't retrieve the latest data archive. Please check your connection or try again.</p>
            </div>
            <button 
              onClick={() => loadVideos(true)}
              className="px-8 py-3 bg-primary-container text-black font-bebas text-xl hover:bg-primary transition-all"
            >
              Re-establish Signal
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {videos.map((video) => (
              <a 
                key={video.id} 
                href={video.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative bg-surface-container-low border border-transparent hover:border-primary/30 transition-all duration-300 block"
              >
                <div className="aspect-video relative overflow-hidden">
                  <img 
                    alt={video.title} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
                    src={video.thumbnail}
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      if (target.src.includes('maxresdefault')) {
                        target.src = target.src.replace('maxresdefault', 'hqdefault');
                      }
                    }}
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute bottom-2 right-2 bg-black/80 px-2 py-1 font-space text-[10px] text-white">{video.duration}</div>
                  <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                    <PlayCircle className="text-white w-12 h-12 fill-white/20" />
                  </div>
                </div>
                
                <div className="p-6">
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="font-bebas text-2xl text-white group-hover:text-primary transition-colors line-clamp-1">{video.title}</h3>
                    <MoreVertical className="text-on-surface-variant w-5 h-5 cursor-pointer hover:text-white" />
                  </div>
                  <p className="font-rajdhani text-on-surface-variant line-clamp-2 mb-4">{video.description}</p>
                  
                  <div className="flex items-center gap-4 border-t border-outline-variant/10 pt-4">
                    <img 
                      alt={video.author} 
                      className="w-8 h-8 rounded-full" 
                      src={video.authorImg || "https://lh3.googleusercontent.com/aida-public/AB6AXuDWRF4Iga4ksM71Re8QVOL3yjVwwCW55pufSvh_fAIscsIjvXgHU9rKOSF-lp_9DRO6qRvyjKKsrfmmvqBLqeIIe7o6hS_3HnKFU3YJEblL49RiIdATkannoWAAlBAAJFxNRhoyMBrFcce0jP_LEBiBEDnA6ryDycFVJgbG-uOimTWfeWk6yXmZ2D_NN7LrZeR1MN6cDl-zu3DjKUq2qzkeu-zljMaRruFpB0ALUWp7uupcpS1HOWWUcrTIHd6SFHeDpwEFgwCKkB4"} 
                      referrerPolicy="no-referrer" 
                    />
                    <div className="flex flex-col">
                      <span className="font-space text-[10px] text-white uppercase font-bold tracking-wider">{video.author}</span>
                      <span className="font-rajdhani text-xs text-on-surface-variant">{video.views} Views • {video.time}</span>
                    </div>
                  </div>
                </div>
              </a>
            ))}
          </div>
        )}

        {!loading && videos.length > 0 && (
          <div className="mt-16 text-center">
            <a 
              href="https://youtube.com/@nexgenxplorer"
              target="_blank"
              rel="noopener noreferrer"
              className="px-12 py-3 border border-primary/20 text-white font-bebas text-2xl hover:bg-primary/10 transition-all inline-block"
            >
              Load More Signals
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
