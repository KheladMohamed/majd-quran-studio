"use client";

import * as React from "react";
import { PlayCircle, Film } from "lucide-react";
import { StudioVideoModal, computeThumbnail } from "@/components/StudioVideoPlayer";
import { MediaItem } from "@/lib/db/types";

const fallbackVideos = [
  { 
    id: "1", 
    title: "تلاوة سورة الرحمن - جودة 4K", 
    type: "فيديو قرآني", 
    desc: "مونتاج وهندسة صوتية لتلاوة مرئية بتقنية 4K مع رسم عثماني دقيق.", 
    category: "video",
    url: "https://www.youtube.com/watch?v=sample1",
    coverImage: ""
  },
  { 
    id: "2", 
    title: "مقطع ريلز - سورة الفجر", 
    type: "شورتس وريلز", 
    desc: "فيديو عمودي سريع التأثير مصمم للمنصات الرقمية لزيادة الانتشار.", 
    category: "reels",
    url: "https://www.youtube.com/shorts/sample2",
    coverImage: ""
  },
  { 
    id: "3", 
    title: "الآيات المكتوبة - سورة الملك", 
    type: "فيديو كلمات بالرسم العثماني", 
    desc: "عرض مريح للعين مع تحريك سلس للكلمات وتزامن حرفي خاشع.", 
    category: "video",
    url: "https://www.youtube.com/watch?v=sample3",
    coverImage: ""
  },
];

export function HomeFeaturedVideos() {
  const [videos, setVideos] = React.useState(fallbackVideos);
  const [activeVideo, setActiveVideo] = React.useState<{
    title: string;
    url: string;
    category?: string;
    desc?: string;
  } | null>(null);

  React.useEffect(() => {
    fetch("/api/media?type=video")
      .then((res) => res.json())
      .then((data) => {
        if (data.success && Array.isArray(data.data) && data.data.length > 0) {
          const mapped = data.data.slice(0, 3).map((item: MediaItem) => ({
            id: item.id,
            title: item.title,
            type: item.category === "reels" ? "شورتس وريلز" : "فيديو قرآني 4K",
            desc: item.description || "إنتاج مرئي سينمائي مع هندسة صوتية دقيقة.",
            category: item.category || "video",
            url: item.url,
            coverImage: item.coverImage,
          }));
          setVideos(mapped);
        }
      })
      .catch(() => {});
  }, []);

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
        {videos.map((item) => {
          const thumbnailSrc = computeThumbnail(item.url, item.coverImage);

          return (
            <div
              key={item.id}
              onClick={() => setActiveVideo(item)}
              className="group block cursor-pointer rounded-2xl p-4 bg-surface/60 border border-border/70 hover:border-primary/50 hover:bg-surface transition-all duration-300"
            >
              <div className="aspect-video bg-slate-950 rounded-xl mb-4 flex items-center justify-center overflow-hidden relative border border-border/40 shadow-sm">
                {thumbnailSrc ? (
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img
                    src={thumbnailSrc}
                    alt={item.title}
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                ) : (
                  <div className="absolute inset-0 bg-primary/5 group-hover:bg-transparent transition-colors" />
                )}

                {/* Dark gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/10 group-hover:from-black/70 transition-colors" />

                <div className="h-14 w-14 rounded-full bg-primary/90 text-primary-foreground shadow-lg flex items-center justify-center group-hover:scale-110 group-hover:bg-primary transition-all duration-300 relative z-10">
                  <PlayCircle className="h-8 w-8" />
                </div>
              </div>

              <div className="flex items-center gap-2 mb-2">
                <span className="text-[11px] font-semibold text-primary bg-primary/10 px-2.5 py-0.5 rounded-full inline-flex items-center gap-1">
                  <Film className="w-3 h-3" />
                  {item.type}
                </span>
              </div>

              <h3 className="font-heading font-bold text-lg mb-1 group-hover:text-primary transition-colors">
                {item.title}
              </h3>

              <p className="text-xs text-muted-foreground leading-relaxed line-clamp-2">
                {item.desc}
              </p>

              <div className="mt-3 pt-3 border-t border-border/50 flex items-center justify-between text-xs text-primary font-semibold">
                <span className="inline-flex items-center gap-1">
                  <PlayCircle className="w-3.5 h-3.5" />
                  مشاهدة الفيديو في المشغل
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Cinema Video Modal */}
      <StudioVideoModal
        isOpen={Boolean(activeVideo)}
        onClose={() => setActiveVideo(null)}
        video={activeVideo}
      />
    </>
  );
}
