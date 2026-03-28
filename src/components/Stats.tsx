import { useEffect, useState } from 'react';
import { Users, Video, Eye, Zap, Loader2 } from 'lucide-react';
import { fetchFullChannelData, ChannelStats } from '../services/youtubeService';

export default function Stats() {
  const [stats, setStats] = useState<ChannelStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadStats() {
      try {
        const data = await fetchFullChannelData();
        setStats(data.stats);
      } catch (error) {
        console.error("Failed to load stats:", error);
      } finally {
        setLoading(false);
      }
    }
    loadStats();
  }, []);

  const statItems = [
    { icon: <Users className="text-secondary w-8 h-8" />, value: stats?.subscribers || "---", label: "Subscribers" },
    { icon: <Video className="text-secondary w-8 h-8" />, value: stats?.videoCount || "---", label: "Videos Published" },
    { icon: <Eye className="text-secondary w-8 h-8" />, value: stats?.totalViews || "---", label: "Total Views" },
    { icon: <Zap className="text-secondary w-8 h-8" />, value: stats?.pulseRating || "---", label: "Pulse Rating" },
  ];

  return (
    <section className="py-12 bg-surface-container-low border-y border-outline-variant/10">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8">
        {loading ? (
          <div className="col-span-full flex items-center justify-center gap-4 py-4">
            <Loader2 className="w-6 h-6 text-primary animate-spin" />
            <span className="font-space text-[10px] text-on-surface-variant tracking-widest uppercase">Syncing Channel Metrics...</span>
          </div>
        ) : (
          statItems.map((stat, index) => (
            <div key={index} className={`flex flex-col items-center text-center ${index !== 0 ? 'md:border-l border-outline-variant/10' : ''}`}>
              <div className="mb-2">{stat.icon}</div>
              <span className="font-bebas text-4xl text-white">{stat.value}</span>
              <span className="font-space text-[10px] text-on-surface-variant tracking-widest uppercase">{stat.label}</span>
            </div>
          ))
        )}
      </div>
    </section>
  );
}
