"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { StudioAudioPreview } from "@/components/StudioAudioPreview";
import { PlayCircle, Sparkles, Mic, Film, Smartphone, BookOpen } from "lucide-react";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { StudioVideoModal, computeThumbnail } from "@/components/StudioVideoPlayer";
import { PortfolioItem } from "@/lib/db/types";

const categories = [
  { id: "all", label: "الكل", icon: Sparkles },
  { id: "audio", label: "هندسة صوتية", icon: Mic },
  { id: "video", label: "مونتاج وفيديو", icon: Film },
  { id: "reels", label: "ريلز وشورتس", icon: Smartphone },
  { id: "khatma", label: "مشاريع ختمات", icon: BookOpen },
];

const portfolioItems: PortfolioItem[] = [
  { 
    id: "1", 
    title: "تلاوة سورة الرحمن", 
    category: "video", 
    type: "فيديو قرآني 4K", 
    desc: "مونتاج مرئي سينمائي مع هندسة صوتية دقيقة وتزامن الخط العثماني.",
    duration: "03:45",
    tags: ["مكس وماستر", "رسم عثماني", "جودة 4K"],
    mediaUrl: "https://www.youtube.com/watch?v=sample1",
    createdAt: new Date().toISOString()
  },
  { 
    id: "2", 
    title: "تنقية تسجيل نادر من الحرم", 
    category: "audio", 
    type: "هندسة صوتية وتنقية", 
    desc: "إزالة الضوضاء والترددات المشوشة مع إعادة بناء عمق الصوت الطبيعي.",
    duration: "04:12",
    tags: ["إزالة ضوضاء", "صدى موزون", "32-bit Float"],
    mediaUrl: "https://actions.google.com/sounds/v1/water/rain_heavy.ogg",
    createdAt: new Date().toISOString()
  },
  { 
    id: "3", 
    title: "مقطع ريلز - سورة الفجر", 
    category: "reels", 
    type: "شورتس وريلز", 
    desc: "فيديو عمودي سريع التأثير مصمم للمنصات الرقمية لزيادة الوصول والتفاعل.",
    duration: "00:58",
    tags: ["Instagram", "TikTok", "تزامن سريع"],
    mediaUrl: "https://www.youtube.com/shorts/sample2",
    createdAt: new Date().toISOString()
  },
  { 
    id: "4", 
    title: "ختمة القارئ - جزء عم كاملاً", 
    category: "khatma", 
    type: "مشروع ختمة", 
    desc: "إنتاج متكامل لصوتيات ومرئيات جزء عم بهوية بصرية موحدة وجودة استديو.",
    duration: "45:00",
    tags: ["إنتاج كامل", "أرشفة", "هوية موحدة"],
    mediaUrl: "",
    createdAt: new Date().toISOString()
  },
  { 
    id: "5", 
    title: "سورة الكهف بمقامات مختلفة", 
    category: "audio", 
    type: "مكس وماسترينج", 
    desc: "موازنة دقيقة بين طبقات الصوت والمقامات الصوتية بأجواء خاشعة ومهيبة.",
    duration: "18:30",
    tags: ["مقامات", "ماسترينج", "ستيريو"],
    mediaUrl: "",
    createdAt: new Date().toISOString()
  },
  { 
    id: "6", 
    title: "الآيات المكتوبة - سورة الملك", 
    category: "video", 
    type: "فيديو كلمات بالرسم العثماني", 
    desc: "عرض مريح للعين مع تحريك سلس للكلمات أثناء ترتيل القارئ.",
    duration: "06:15",
    tags: ["خط عثماني", "تزامن حرفي", "خلفية هادئة"],
    mediaUrl: "https://www.youtube.com/watch?v=sample3",
    createdAt: new Date().toISOString()
  },
];

export default function PortfolioPage() {
  const [activeCategory, setActiveCategory] = React.useState("all");
  const [items, setItems] = React.useState(portfolioItems);
  const [activeVideo, setActiveVideo] = React.useState<{
    title: string;
    url: string;
    category?: string;
    desc?: string;
    duration?: string;
  } | null>(null);

  React.useEffect(() => {
    Promise.all([
      fetch("/api/portfolio").then((r) => r.json()),
      fetch("/api/media?type=video").then((r) => r.json()),
    ])
      .then(([portRes, mediaRes]) => {
        let combined: PortfolioItem[] = portfolioItems;
        if (portRes.success && Array.isArray(portRes.data) && portRes.data.length > 0) {
          combined = portRes.data;
        }

        // Also ensure any videos from media table are present in portfolio
        if (mediaRes.success && Array.isArray(mediaRes.data)) {
          const mediaVideos: PortfolioItem[] = mediaRes.data.map((m: {
            id: string;
            title: string;
            category?: string;
            description?: string;
            duration?: string;
            url: string;
            coverImage?: string;
            createdAt: string;
          }) => {
            const isReel = m.category === "reels" || m.url.includes("/shorts/");
            return {
              id: "media-" + m.id,
              title: m.title,
              category: (isReel ? "reels" : "video") as "video" | "audio" | "reels" | "khatma",
              type: isReel ? "شورتس وريلز" : "فيديو قرآني 4K",
              desc: m.description || m.title,
              duration: m.duration || "03:00",
              tags: isReel ? ["ريلز", "Instagram", "تزامن سريع"] : ["فيديو", "جودة 4K", "رسم عثماني"],
              mediaUrl: m.url,
              coverImage: m.coverImage,
              createdAt: m.createdAt,
            };
          });

          // Merge without duplicate URLs
          const existingUrls = new Set(combined.map((c) => c.mediaUrl).filter(Boolean));
          const toAdd = mediaVideos.filter((v) => !existingUrls.has(v.mediaUrl));
          combined = [...toAdd, ...combined];
        }

        setItems(combined);
      })
      .catch(() => {});
  }, []);

  const filteredItems = items.filter(
    (item) => activeCategory === "all" || item.category === activeCategory
  );

  return (
    <div className="container mx-auto px-4 md:px-8 py-12 md:py-20 relative overflow-hidden">
      {/* Ambient background glows */}
      <div className="ambient-glow-circle top-10 right-1/4 w-96 h-96 bg-primary/10" />
      <div className="ambient-glow-circle bottom-20 left-1/4 w-80 h-80 bg-accent/10" />

      {/* Header section */}
      <div className="text-center max-w-3xl mx-auto mb-14 relative z-10">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold mb-4 border border-primary/20">
          <Sparkles className="w-3.5 h-3.5" />
          <span>إتقان فني في خدمة القرآن</span>
        </div>
        <h1 className="text-4xl md:text-5xl font-bold font-heading text-foreground mb-6 leading-tight">
          معرض أعمال استديو مجد
        </h1>
        <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
          استمع وشاهد نماذج واقعية من إنتاجنا. نفخر بمساعدة القرّاء وصناع المحتوى على تقديم كتاب الله في أبهى حلة فنية وصوتية.
        </p>
      </div>

      {/* Interactive Mastering Console Spotlight */}
      <div className="mb-20 relative z-10">
        <StudioAudioPreview />
      </div>

      {/* Category Pills Filter */}
      <div className="flex flex-wrap items-center justify-center gap-2.5 mb-14 relative z-10">
        {categories.map((cat) => {
          const Icon = cat.icon;
          const isSelected = activeCategory === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={cn(
                "inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs md:text-sm font-medium transition-all duration-200 select-none border",
                isSelected
                  ? "bg-primary text-primary-foreground border-primary shadow-sm"
                  : "bg-surface-secondary/50 hover:bg-surface-secondary text-muted-foreground hover:text-foreground border-border/70"
              )}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{cat.label}</span>
            </button>
          );
        })}
      </div>

      {/* Portfolio Items Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 relative z-10">
        {filteredItems.map((item) => {
          const videoUrl = item.mediaUrl || (item.category === "reels" ? "https://www.youtube.com/shorts/sample" : "https://www.youtube.com/watch?v=sample1");
          const thumbnailSrc = computeThumbnail(videoUrl, item.coverImage);

          return (
            <div
              key={item.id}
              className="group glass-card rounded-2xl p-5 border border-border/80 hover:border-accent/50 shadow-subtle hover:shadow-elevated transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Media Thumbnail - click to open Cinema Player */}
                <div 
                  onClick={() => {
                    setActiveVideo({
                      title: item.title,
                      url: videoUrl,
                      category: item.category,
                      desc: item.desc,
                      duration: item.duration,
                    });
                  }}
                  className="aspect-video cursor-pointer bg-slate-950 rounded-xl mb-5 flex items-center justify-center overflow-hidden relative border border-border/60 group-hover:border-primary/50 transition-all shadow-sm"
                  title="انقر لتشغيل الفيديو في مشغل الاستديو"
                >
                  {thumbnailSrc ? (
                    /* eslint-disable-next-line @next/next/no-img-element */
                    <img
                      src={thumbnailSrc}
                      alt={item.title}
                      className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  ) : (
                    <div className="absolute inset-0 bg-gradient-to-br from-surface to-surface-secondary flex items-center justify-center">
                      <Film className="w-10 h-10 text-muted-foreground/30" />
                    </div>
                  )}

                  {/* Dark gradient overlay so play button pops */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-black/15 group-hover:from-black/70 transition-colors" />

                  <div className="h-14 w-14 rounded-full bg-primary/90 text-primary-foreground shadow-lg flex items-center justify-center group-hover:scale-110 group-hover:bg-primary transition-all duration-300 relative z-10">
                    <PlayCircle className="h-8 w-8" />
                  </div>

                  {/* Duration Badge */}
                  <span className="absolute top-3 end-3 px-2 py-0.5 rounded-md bg-black/70 text-white font-mono text-[11px] backdrop-blur-sm z-10" dir="ltr">
                    {item.duration}
                  </span>
                </div>

                {/* Type and Meta */}
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-[11px] font-semibold text-primary bg-primary/10 px-2.5 py-0.5 rounded-full">
                    {item.type}
                  </span>
                </div>

                <h3 className="font-heading font-bold text-xl mb-2 text-foreground group-hover:text-primary transition-colors">
                  {item.title}
                </h3>
                
                <p className="text-xs md:text-sm text-muted-foreground leading-relaxed mb-4">
                  {item.desc}
                </p>
              </div>

              {/* Tags and CTA */}
              <div className="pt-4 border-t border-border/50 flex items-center justify-between">
                <div className="flex flex-wrap gap-1.5">
                  {item.tags.map((tag, idx) => (
                    <span key={idx} className="text-[10px] text-muted-foreground bg-surface-secondary/70 px-2 py-0.5 rounded">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-3">
                  <button
                    onClick={() => {
                      setActiveVideo({
                        title: item.title,
                        url: videoUrl,
                        category: item.category,
                        desc: item.desc,
                        duration: item.duration,
                      });
                    }}
                    className="text-xs text-primary hover:text-accent font-semibold inline-flex items-center gap-1"
                  >
                    <PlayCircle className="w-3.5 h-3.5" />
                    <span>تشغيل</span>
                  </button>
                  <span className="text-border text-xs">•</span>
                  <Button variant="ghost" size="sm" asChild className="text-muted-foreground hover:text-foreground font-medium p-0 h-auto text-xs">
                    <Link href={`/contact?item=${encodeURIComponent(item.title)}`}>
                      اطلب مثله
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      
      {filteredItems.length === 0 && (
        <div className="text-center py-20 text-muted-foreground relative z-10">
          لا توجد أعمال مطابقة لهذا التصنيف حالياً.
        </div>
      )}

      {/* Portfolio Bottom Banner */}
      <div className="mt-20 glass-card rounded-3xl p-8 md:p-12 border border-border/80 text-center max-w-4xl mx-auto relative z-10 shadow-elevated">
        <h3 className="text-2xl md:text-3xl font-bold font-heading text-foreground mb-4">
          هل تريد معاينة عينة مجانية لتسجيلك الخاص؟
        </h3>
        <p className="text-muted-foreground text-sm md:text-base max-w-xl mx-auto mb-8 leading-relaxed">
          أرسل لنا مقطعاً قصيراً (دقيقة واحدة) من تلاوتك وسنقوم بتنقيته وهندسته لتسمع الفرق بنفسك قبل بدء أي مشروع.
        </p>
        <Button size="xl" asChild className="px-8 shadow-md">
          <Link href="/contact">أرسل عينتك المجانية الآن</Link>
        </Button>
      </div>

      {/* Cinema Video Player Modal */}
      <StudioVideoModal
        isOpen={Boolean(activeVideo)}
        onClose={() => setActiveVideo(null)}
        video={activeVideo}
      />
    </div>
  );
}
