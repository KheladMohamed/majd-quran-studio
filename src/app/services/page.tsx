import { siteConfig } from "@/config/site";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  ArrowLeft, AudioLines, Wand2, SlidersHorizontal, Video, Type, Palette, BookOpen, 
  Sparkles, CheckCircle2, MessageSquare, Smartphone
} from "lucide-react";
import { FaYoutube } from "react-icons/fa";
import Link from "next/link";

const iconMap: Record<string, React.ElementType> = {
  Smartphone,
  AudioLines,
  Wand2,
  SlidersHorizontal,
  Video,
  Type,
  Palette,
  Youtube: FaYoutube,
  BookOpen,
};

// Expanded detailed deliverables per service based on actual service scope
const serviceHighlights: Record<string, string[]> = {
  "beginner-prep": [
    "فحص جودة تسجيل الهاتف وتقديم نصائح فورية مجانية لتحسينها",
    "عزل صدى الغرفة وضجيج المكيف أو الشارع بتقنية الذكاء الصوتي",
    "عينة تجريبية مسموعة لتلاوتك قبل الاعتماد النهائي",
    "توجيه فني مخصص للمبتدئين لاختيار أفضل وضعية تسجيل وتطبيقات"
  ],
  "audio-engineering": [
    "معالجة متقدمة لطبقات الصوت وعمق التلاوة",
    "ضبط الصدى القرآني المناسب لنبرة القارئ ومقامه",
    "تصدير بجودة استديو عالية (WAV 24-bit / 48kHz)"
  ],
  "audio-cleanup": [
    "إزالة التشويش وضوضاء التكييف وأصوات الهواء",
    "عزل الترددات الحادة وتنقية مخارج الحروف",
    "تحسين تسجيلات الهواتف والمايكات غير المجهزة"
  ],
  "mixing-mastering": [
    "توازن دقيق بين مستويات التلاوة والصوت المحيط",
    "مواءمة مستويات الصوت مع معايير منصات البث (LUFS)",
    "إضفاء الدفء والخشوع على التلاوة"
  ],
  "quran-video-editing": [
    "إخراج مرئي سينمائي عالي الدقة (4K / 60fps)",
    "خلفيات بصرية هادئة ومتناسقة مع جو الآيات",
    "تنسيقات متعددة لليوتيوب، إنستغرام، وتيك توك"
  ],
  "ayah-videos": [
    "كتابة الآيات بالرسم العثماني المعتمد والمضبوط",
    "تزامن دقيق للكلمة مع صوت القارئ ثانية بثانية",
    "تأثيرات بصرية راقية ومريحة للعين"
  ],
  "branding": [
    "تصميم غلاف القناة والصورة الشخصية للقارئ",
    "قوالب صور مصغرة (Thumbnails) جذابة واحترافية",
    "شعار مخصص وبصمة بصرية مميزة لحساباتك"
  ],
  "channel-management": [
    "جدولة ونشر المقاطع بانتظام واستراتيجية مدروسة",
    "تحسين محركات البحث للقرآن (SEO العناوين والكلمات المفتاحية)",
    "متابعة إحصائيات التفاعل ونمو القناة"
  ],
  "khatma-production": [
    "خطة إنتاج متكاملة لختمة المصحف الشريف",
    "توحيد معايير الصوت والهندسة لكافة الأجزاء والأسداس",
    "أرشفة وتسمية دقيقة وفق ترتيب سور المصحف"
  ],
};

export const metadata = {
  title: `الخدمات | ${siteConfig.name}`,
  description: "اكتشف خدماتنا المتكاملة في الهندسة الصوتية والمونتاج والتصميم لإنتاج محتوى قرآني احترافي.",
};

export default function ServicesPage() {
  return (
    <div className="container mx-auto px-4 md:px-8 py-12 md:py-20 relative overflow-hidden">
      {/* Ambient background glow */}
      <div className="ambient-glow-circle top-10 right-1/4 w-96 h-96 bg-primary/10" />
      <div className="ambient-glow-circle bottom-20 left-1/4 w-80 h-80 bg-accent/10" />

      {/* Header section */}
      <div className="max-w-3xl mb-16 text-start relative z-10">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold mb-4 border border-primary/20">
          <Sparkles className="w-3.5 h-3.5" />
          <span>خدمات متخصصة ومعايير إتقان</span>
        </div>
        <h1 className="text-4xl md:text-5xl font-bold font-heading text-foreground mb-6 leading-tight">
          خدماتنا لإنتاج القرآن الكريم
        </h1>
        <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
          نقدم مجموعة متكاملة من الخدمات لإنتاج وتوزيع تلاوات القرآن الكريم بأعلى معايير الجودة العالمية، مصممة خصيصاً لتلبية متطلبات القرّاء، وصنّاع المحتوى، والقنوات الإسلامية.
        </p>
      </div>

      {/* Grid of services */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10">
        {siteConfig.services.map((service) => {
          const Icon = iconMap[service.icon] || AudioLines;
          const highlights = serviceHighlights[service.id] || [];

          return (
            <Card
              key={service.id}
              id={service.id}
              className="scroll-m-28 glass-card border border-border/80 hover:border-accent/40 shadow-subtle hover:shadow-elevated transition-all duration-300 flex flex-col justify-between"
            >
              <CardHeader>
                <div className="flex items-center justify-between mb-4">
                  <div className="h-14 w-14 rounded-2xl bg-primary/10 dark:bg-primary/20 flex items-center justify-center text-primary border border-primary/20">
                    <Icon className="h-7 w-7" />
                  </div>
                  <span className="text-[11px] font-semibold text-accent bg-accent/10 px-2.5 py-1 rounded-full border border-accent/20">
                    استديو مجد
                  </span>
                </div>
                
                <CardTitle className="text-2xl mb-2">{service.title}</CardTitle>
                <CardDescription className="text-sm md:text-base text-muted-foreground leading-relaxed">
                  {service.description}
                </CardDescription>

                {/* Service highlights bullet points */}
                {highlights.length > 0 && (
                  <div className="pt-4 border-t border-border/50 mt-4 space-y-2">
                    <span className="text-xs font-semibold text-foreground block mb-2">ما الذي ستحصل عليه:</span>
                    {highlights.map((hl, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-xs md:text-sm text-foreground/80">
                        <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                        <span>{hl}</span>
                      </div>
                    ))}
                  </div>
                )}
              </CardHeader>18eb 5cdf

              <CardContent className="pt-4 border-t border-border/50">
                <div className="flex flex-col sm:flex-row gap-3">
                  <Button asChild size="default" className="flex-1 shadow-sm">
                    <Link href={`/contact?service=${encodeURIComponent(service.title)}`}>
                      <MessageSquare className="w-4 h-4 ms-2" />
                      طلب الخدمة
                    </Link>
                  </Button>
                  <Button variant="outline" asChild size="default" className="flex-1">
                    <Link href={`/portfolio?category=${service.id}`}>
                      <span>مشاهدة نماذج</span>
                      <ArrowLeft className="mr-2 h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Custom request CTA */}
      <div className="mt-20 glass-card rounded-3xl p-8 md:p-12 border border-border/80 text-center max-w-4xl mx-auto relative z-10 shadow-elevated">
        <h3 className="text-2xl md:text-3xl font-bold font-heading text-foreground mb-4">
          هل تحتاج إلى خدمة غير مذكورة أو حزمة مخصصة؟
        </h3>
        <p className="text-muted-foreground text-sm md:text-base max-w-xl mx-auto mb-8 leading-relaxed">
          نحن نوفر حلولاً مصممة بالكامل وفق طبيعة تلاوتك ومشروعك، سواء كنت تسجل لأول مرة أو تمتلك قناة كبرى.
        </p>
        <Button size="xl" asChild className="px-8 shadow-md">
          <Link href="/contact">تواصل معنا لمناقشة مشروعك</Link>
        </Button>
      </div>
    </div>
  );
}
