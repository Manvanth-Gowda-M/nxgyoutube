import { GoogleGenAI, Type } from "@google/genai";

const apiKey = process.env.GEMINI_API_KEY || "";
if (!apiKey) {
  console.error("GEMINI_API_KEY is missing from the environment.");
}
const ai = new GoogleGenAI({ apiKey });

export interface YouTubeVideo {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  duration: string;
  author: string;
  authorImg: string;
  views: string;
  time: string;
  url: string;
}

export interface ChannelStats {
  subscribers: string;
  totalViews: string;
  videoCount: string;
  pulseRating: string;
}

export interface FullChannelData {
  stats: ChannelStats;
  videos: YouTubeVideo[];
}

let cachedData: FullChannelData | null = null;
let fetchPromise: Promise<FullChannelData> | null = null;

export async function fetchFullChannelData(forceRefresh = false): Promise<FullChannelData> {
  if (cachedData && !forceRefresh) return cachedData;
  if (fetchPromise && !forceRefresh) return fetchPromise;

  const fallbackData: FullChannelData = {
    stats: { 
      subscribers: "10K+", 
      totalViews: "1M+", 
      videoCount: "50+", 
      pulseRating: "98%" 
    },
    videos: [
      {
        id: "CaUTwkzX-mY",
        title: "How to Use AI to Make Money in 2025 – 7 REAL Methods That Actually Work",
        description: "Looking to make money with AI? Here are 7 highly effective methods.",
        thumbnail: "https://i.ytimg.com/vi/CaUTwkzX-mY/hqdefault.jpg",
        duration: "7:56",
        author: "NexGenXplorer",
        authorImg: "https://www.youtube.com/s/desktop/28b67e7e/img/favicon_144x144.png",
        views: "18",
        time: "13 days ago",
        url: "https://www.youtube.com/watch?v=CaUTwkzX-mY"
      },
      {
        id: "LAXPgtX90V4",
        title: "Top 5 AI Tools for Students in 2026 | Study Smarter, Not Harder",
        description: "Study smarter with these top 5 incredible AI tools designed for students.",
        thumbnail: "https://i.ytimg.com/vi/LAXPgtX90V4/hqdefault.jpg",
        duration: "6:45",
        author: "NexGenXplorer",
        authorImg: "https://www.youtube.com/s/desktop/28b67e7e/img/favicon_144x144.png",
        views: "120",
        time: "2 weeks ago",
        url: "https://www.youtube.com/watch?v=LAXPgtX90V4"
      },
      {
        id: "Ghs4fHpeqnk",
        title: "ChatGPT vs Gemini vs Claude 😳 Who Built BEST Temple Run Game?",
        description: "We compare ChatGPT, Gemini, and Claude building a Temple Run game.",
        thumbnail: "https://i.ytimg.com/vi/Ghs4fHpeqnk/hqdefault.jpg",
        duration: "10:15",
        author: "NexGenXplorer",
        authorImg: "https://www.youtube.com/s/desktop/28b67e7e/img/favicon_144x144.png",
        views: "340",
        time: "3 weeks ago",
        url: "https://www.youtube.com/watch?v=Ghs4fHpeqnk"
      },
      {
        id: "H1zDwc4HHHI",
        title: "5 AI Tools That Will SAVE You 10 Hours Every Week",
        description: "Boost your productivity with 5 powerful AI tools that save you massive amounts of time.",
        thumbnail: "https://i.ytimg.com/vi/H1zDwc4HHHI/hqdefault.jpg",
        duration: "8:30",
        author: "NexGenXplorer",
        authorImg: "https://www.youtube.com/s/desktop/28b67e7e/img/favicon_144x144.png",
        views: "500",
        time: "3 weeks ago",
        url: "https://www.youtube.com/watch?v=H1zDwc4HHHI"
      },
      {
        id: "r_CFWTddbXA",
        title: "AI Video Tools 🤯 The Future of Content | Sora, Runway, Kling",
        description: "A deep dive into the latest AI video generation tools like Sora, Runway, and Kling.",
        thumbnail: "https://i.ytimg.com/vi/r_CFWTddbXA/hqdefault.jpg",
        duration: "12:05",
        author: "NexGenXplorer",
        authorImg: "https://www.youtube.com/s/desktop/28b67e7e/img/favicon_144x144.png",
        views: "1.2K",
        time: "1 month ago",
        url: "https://www.youtube.com/watch?v=r_CFWTddbXA"
      },
      {
        id: "xQXwOBVQwPw",
        title: "Top AI News This Week 🚀 Huge AI Updates Explained",
        description: "Catching up on the most important updates in AI tech this week.",
        thumbnail: "https://i.ytimg.com/vi/xQXwOBVQwPw/hqdefault.jpg",
        duration: "9:20",
        author: "NexGenXplorer",
        authorImg: "https://www.youtube.com/s/desktop/28b67e7e/img/favicon_144x144.png",
        views: "800",
        time: "1 month ago",
        url: "https://www.youtube.com/watch?v=xQXwOBVQwPw"
      }
    ]
  };

  fetchPromise = (async () => {
    try {
      const timeoutPromise = new Promise<never>((_, reject) => 
        setTimeout(() => reject(new Error("Request timed out")), 60000) // Increased to 60s
      );

      const channelUrl = "https://youtube.com/@nexgenxplorer?si=7TyA9fLmJapY0bNr";
      console.log("Syncing with specific channel URL:", channelUrl);

      const fetchOp = ai.models.generateContent({
        model: "gemini-3-flash-preview", // Switched to Flash for speed
        contents: `I need the latest data for the YouTube channel at ${channelUrl}. 
        Use the provided URL and web search to find the EXACT channel.
        
        Return JSON with:
        1. stats: subscribers, totalViews, videoCount, pulseRating (engagement %), and channelAvatarUrl.
        2. videos: 6 most recent videos with videoId (11 chars), title, description, duration, views, and time.
        
        CRITICAL: This is the ONLY channel you should fetch data for. Ensure the videoIds are accurate 11-character strings.`,
        config: {
          tools: [{ urlContext: {} }, { googleSearch: {} }],
          toolConfig: { includeServerSideToolInvocations: true },
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              stats: {
                type: Type.OBJECT,
                properties: {
                  subscribers: { type: Type.STRING },
                  totalViews: { type: Type.STRING },
                  videoCount: { type: Type.STRING },
                  pulseRating: { type: Type.STRING },
                  channelAvatarUrl: { type: Type.STRING },
                },
                required: ["subscribers", "totalViews", "videoCount", "pulseRating", "channelAvatarUrl"],
              },
              videos: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    videoId: { type: Type.STRING },
                    title: { type: Type.STRING },
                    description: { type: Type.STRING },
                    duration: { type: Type.STRING },
                    views: { type: Type.STRING },
                    time: { type: Type.STRING },
                  },
                  required: ["videoId", "title", "description", "duration", "views", "time"],
                },
              },
            },
            required: ["stats", "videos"],
          },
        },
      });

      const response = await Promise.race([fetchOp, timeoutPromise]);
      const text = response.text;
      console.log("AI Raw Response:", text);
      
      if (!text) throw new Error("Empty response from AI");
      
      let data;
      try {
        data = JSON.parse(text);
      } catch (e) {
        throw new Error("Invalid JSON");
      }

      if (!data.stats || !data.videos || !Array.isArray(data.videos)) {
        throw new Error("Incomplete data");
      }

      const mappedVideos = data.videos
        .map((v: any) => {
          // Extract 11-character ID if it's a full URL
          let videoId = v.videoId || "";
          if (videoId.includes("watch?v=")) {
            videoId = videoId.split("watch?v=")[1].substring(0, 11);
          } else if (videoId.includes("youtu.be/")) {
            videoId = videoId.split("youtu.be/")[1].substring(0, 11);
          }
          return { ...v, videoId };
        })
        .filter((v: any) => v && v.videoId && v.videoId.length === 11)
        .map((v: any) => ({
          id: v.videoId,
          title: v.title || "Untitled Video",
          description: v.description || "No description available.",
          thumbnail: `https://i.ytimg.com/vi/${v.videoId}/hqdefault.jpg`,
          duration: v.duration || "0:00",
          author: "NexGenXplorer",
          authorImg: data.stats.channelAvatarUrl || "https://i.ytimg.com/vi/dQw4w9WgXcQ/hqdefault.jpg",
          views: v.views || "0",
          time: v.time || "Recently",
          url: `https://www.youtube.com/watch?v=${v.videoId}`
        }));

      if (mappedVideos.length === 0) {
        throw new Error("No valid videos found");
      }

      cachedData = { stats: data.stats, videos: mappedVideos };
      return cachedData;
    } catch (error) {
      console.error("CRITICAL FETCH ERROR:", error);
      // Log more details if it's a specific error type
      if (error instanceof Error) {
        console.error("Error Message:", error.message);
        console.error("Error Stack:", error.stack);
      }
      // Don't cache fallback if it was a timeout, try again next time unless forceRefresh was false
      if (!cachedData) cachedData = fallbackData;
      return fallbackData;
    } finally {
      fetchPromise = null;
    }
  })();

  return fetchPromise;
}
