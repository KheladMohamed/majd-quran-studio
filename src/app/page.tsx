import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { siteConfig } from "@/config/site";
import { StudioAudioPreview } from "@/components/StudioAudioPreview";
import { HomeFeaturedVideos } from "@/components/HomeFeaturedVideos";
import { BeginnerStudioGuide } from "@/components/BeginnerStudioGuide";
import { FreeEvaluationCard } from "@/components/FreeEvaluationCard";
import { StudioStandards } from "@/components/StudioStandards";
import { 
  AudioLines, Wand2, SlidersHorizontal, Video, Type, Palette, BookOpen,
  ArrowLeft, CheckCircle2, PlayCircle, Clock, Sparkles, Mic, Layers,
  Smartphone, Zap, Star
} from "lucide-react";
import { FaYoutube, FaWhatsapp } from "react-icons/fa";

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

export default function Home() {
  return (
    <div className="flex flex-col gap-24 md:gap-32 pb-24 overflow-hidden">
      
      {/* Hero Section */}
      <section className="relative pt-12 md:pt-20 pb-16 md:pb-24 overflow-hidden islamic-star-pattern">
        {/* Soft manuscript ambient radial light */}
        <div className="ambient-glow-hero" />
        <div className="ambient-glow-circle top-10 right-10 w-96 h-96 bg-primary/20 dark:bg-primary/30" />
        <div className="ambient-glow-circle top-40 left-10 w-80 h-80 bg-accent/20 dark:bg-accent/25" />

        <div className="container mx-auto px-4 md:px-8 relative z-10 flex flex-col items-center text-center">
          
          {/* Subtle Islamic Luxury badge */}
          <div className="inline-flex items-center gap-2 py-1.5 px-5 rounded-full bg-surface/80 dark:bg-surface/60 border border-accent/40 backdrop-blur-md text-foreground text-xs md:text-sm font-semibold mb-8 shadow-xs">
            <span className="text-accent text-xs">✦</span>
            <span className="font-heading font-bold text-primary dark:text-accent">استديو مَجْد الفاخر</span>
            <span className="text-accent/60">•</span>
            <span className="text-muted-foreground font-medium">الإنتاج الصوتي والمرئي للقرآن الكريم</span>
            <span className="text-accent text-xs">✦</span>
          </div>

          {/* Hero Main Headline */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold font-heading text-foreground max-w-4xl tracking-tight leading-[1.18] mb-6">
            خلّي صوت تلاوتك يوصل <span className="text-gold-gradient relative inline-block">بأفخم نقاء وأجلّ صورة</span>.
          </h1>

          {/* Hero Subtitle */}
          <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-2xl mb-10 leading-relaxed font-sans">
            الاستديو الدولي الرائد في هندسة وإنتاج تلاوات القرآن الكريم. من أول تسجيل بهاتفك المحمول وحتى أضخم مشاريع الختمات، نضمن لك نقاءً صوتياً عالمياً وإخراجاً مرئياً سينمائياً يليق بجلال كلام الله.
          </p>
          
          {/* Action CTAs */}
          <div className="flex flex-wrap items-center justify-center gap-4 w-full sm:w-auto mb-16">
            <Button size="xl" asChild className="w-full sm:w-auto text-base h-13 px-8 shadow-md shadow-primary/25 btn-interactive gap-2 bg-primary hover:bg-primary-hover text-primary-foreground border border-accent/30">
              <a
                href={`https://wa.me/${siteConfig.contact.whatsapp.replace(/\+/g, "")}?text=${encodeURIComponent("السلام عليكم، أرغب في فحص تسجيل تلاوتي والحصول على عينة مجانية.")}`}
                target="_blank"
                rel="noreferrer"
              >
                <Sparkles className="w-4 h-4 text-accent" />
                <span className="font-semibold">ابدأ تسجيلك الأول (عينة مجانية)</span>
              </a>
            </Button>
            <Button size="xl" variant="outline" asChild className="w-full sm:w-auto text-base h-13 px-8 gap-2.5 btn-interactive border-accent/50 text-foreground hover:bg-surface-secondary/80">
              <Link href="/guide">
                <Smartphone className="h-5 w-5 text-accent" />
                <span>دليل المبتدئين للتسجيل</span>
              </Link>
            </Button>
            <Button size="xl" variant="ghost" asChild className="w-full sm:w-auto text-base h-13 px-8 gap-2.5 btn-interactive text-foreground hover:text-accent">
              <Link href="/portfolio">
                <PlayCircle className="h-5 w-5 text-accent" />
                <span>استمع إلى أعمالنا</span>
              </Link>
            </Button>
          </div>

          {/* Integrated Interactive Studio Audio Mastering Console */}
          <div className="w-full mt-4 manuscript-frame-gold rounded-3xl p-1 md:p-2 bg-gradient-to-b from-accent/20 via-transparent to-transparent">
            <StudioAudioPreview />
          </div>

        </div>
      </section>

      {/* Trust & Quality Indicators */}
      <section className="container mx-auto px-4 md:px-8 -mt-10 md:-mt-16 relative z-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {[
            { 
              title: "عينة مسموعة مجانية قبل الدفع", 
              desc: "نسمعك نتيجة التنقية والصدى على صوتك مجاناً لتتأكد من الجودة أولاً" 
            },
            { 
              title: "معالجة مخصصة لتسجيلات الهواتف", 
              desc: "عزل صدى الغرفة وضوضاء الشارع بتقنية 32-bit Float دون المساس بنبرتك" 
            },
            { 
              title: "مونتاج ريلز بالرسم العثماني 4K", 
              desc: "إخراج مرئي متناسق مع التزامن الدقيق لكلمات مصحف المدينة الشريف" 
            },
            { 
              title: "توجيه واستشارة للمبتدئين", 
              desc: "نصائح وإرشادات من مهندس الصوت لتطوير مكان التسجيل واختيار المقامات" 
            }
          ].map((feature, i) => (
            <div
              key={i}
              className="flex flex-col gap-2 p-5 rounded-2xl glass-card border border-border/80 shadow-subtle hover:border-accent/60 transition-all duration-300 card-interactive"
            >
              <div className="flex items-center gap-3">
                <div className="h-8 w-8 rounded-lg bg-accent/15 text-accent flex items-center justify-center shrink-0 border border-accent/20">
                  <CheckCircle2 className="h-4 w-4 text-accent" />
                </div>
                <h3 className="font-heading font-bold text-sm text-foreground">
                  {feature.title}
                </h3>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed pe-2">
                {feature.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* The 4-Step Beginner Reciter Journey */}
      <section className="container mx-auto px-4 md:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-accent/15 text-accent text-xs font-semibold mb-3 border border-accent/20">
            <Zap className="w-3.5 h-3.5" />
            <span>بسيطة وسلسة للغاية</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold font-heading mb-4 text-foreground">
            رحلة القارئ المبتدئ: كيف تبدأ في 4 خطوات؟
          </h2>
          <p className="text-muted-foreground text-sm md:text-base leading-relaxed">
            لا داعي للقلق بشأن البرامج المعقدة أو التكاليف العالية. خطواتنا مدروسة لتمنحك بداية آمنة ومريحة.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {[
            {
              num: "1",
              title: "سجّل بهاتفك في غرفتك",
              desc: "افتح مسجل الهاتف، اجلس في مكان هادئ، واقرأ بخشوع وسكينة. لا تشغل بالك بالضوضاء الخفيفة.",
              icon: Smartphone,
              tip: "نصيحة: ضع الهاتف على مسافة 15 سم."
            },
            {
              num: "2",
              title: "أرسل التسجيل عبر واتساب",
              desc: "أرسل الملف الصوتي كمستند إلى مهندس الصوت لدينا بضغطة زر دون أي تعقيد تقني.",
              icon: Mic,
              tip: "نصيحة: احفظ الملف بصيغة M4A أو WAV."
            },
            {
              num: "3",
              title: "عينة مجانية + هندسة صوتية",
              desc: "نقوم بعزل الضوضاء، ضبط الصدى القرآني الموزون، ونرسل لك عينة مسموعة مجانية لتطمئن.",
              icon: Wand2,
              tip: "ضمان: بدون أي شروط أو دفع مسبق."
            },
            {
              num: "4",
              title: "استلم تلاوتك وفيديو ريلز جاهز",
              desc: "تستلم ملف الصوت النقي عالي الدقة بالإضافة إلى فيديو عمودي جذاب بالرسم العثماني لنشره على منصاتك.",
              icon: Sparkles,
              tip: "جاهز فوراً لـ Reels, TikTok, Shorts."
            },
          ].map((step, idx) => {
            const Icon = step.icon;
            return (
              <div
                key={idx}
                className="glass-card rounded-2xl p-6 border border-border/80 flex flex-col justify-between hover:border-primary/50 transition-all duration-300 relative group"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-3xl font-mono font-bold text-accent group-hover:scale-110 transition-transform">
                      0{step.num}
                    </span>
                    <div className="h-10 w-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>
                  <h3 className="font-heading font-bold text-base text-foreground mb-2">
                    {step.title}
                  </h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {step.desc}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-border/50 text-[11px] text-accent font-medium">
                  {step.tip}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Interactive Beginner Recording Guide */}
      <section className="container mx-auto px-4 md:px-8">
        <BeginnerStudioGuide />
      </section>

      {/* Free Sample Evaluation Card */}
      <section className="container mx-auto px-4 md:px-8" id="free-evaluation">
        <FreeEvaluationCard />
      </section>

      {/* Services Overview */}
      <section className="container mx-auto px-4 md:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-accent/10 text-accent text-xs font-semibold mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            مجالات العمل
          </div>
          <h2 className="text-3xl md:text-4xl font-bold font-heading mb-4 text-foreground">
            خدماتنا المتخصصة
          </h2>
          <p className="text-muted-foreground text-sm md:text-base leading-relaxed">
            نقدم مجموعة متكاملة من الخدمات لتسجيل وإنتاج وتوزيع تلاوات القرآن الكريم بأعلى معايير الجودة العالمية.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {siteConfig.services.slice(0, 6).map((service) => {
            const Icon = iconMap[service.icon] || AudioLines;
            return (
              <Card
                key={service.id}
                className="group glass-card border border-border/70 hover:border-accent/50 transition-all duration-300 flex flex-col justify-between"
              >
                <CardHeader>
                  <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center mb-5 group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-200 text-primary">
                    <Icon className="h-6 w-6 transition-transform duration-200 group-hover:scale-110" />
                  </div>
                  <CardTitle className="text-lg leading-snug">{service.title}</CardTitle>
                  <CardDescription className="text-sm mt-2 leading-relaxed">
                    {service.description}
                  </CardDescription>
                </CardHeader>
                <CardContent className="pt-2">
                  <Link 
                    href={`/services#${service.id}`}
                    className="inline-flex items-center gap-2 text-xs font-semibold text-primary group-hover:text-accent transition-colors"
                  >
                    <span>تفاصيل الخدمة</span>
                    <ArrowLeft className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-x-1" />
                  </Link>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="text-center mt-12">
          <Button variant="outline" size="lg" asChild className="rounded-xl">
            <Link href="/services">استعراض كافة الخدمات بالتفصيل</Link>
          </Button>
        </div>
      </section>

      {/* Studio Professional Gear & Quality Standards */}
      <section className="container mx-auto px-4 md:px-8">
        <StudioStandards />
      </section>

      {/* Featured Work / Portfolio Preview */}
      <section className="container mx-auto px-4 md:px-8">
        <div className="glass-card rounded-3xl p-8 md:p-12 border border-border/80 shadow-elevated relative overflow-hidden">
          
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 mb-12">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold mb-2">
                <Mic className="w-3.5 h-3.5" />
                نماذج الإنتاج
              </div>
              <h2 className="text-3xl md:text-4xl font-bold font-heading mb-2 text-foreground">
                نماذج من أعمالنا
              </h2>
              <p className="text-muted-foreground text-sm md:text-base max-w-xl leading-relaxed">
                استمع وشاهد جودة إنتاجنا في الهندسة الصوتية ومونتاج فيديوهات القرآن الكريم.
              </p>
            </div>
            <Button asChild size="lg" className="rounded-xl">
              <Link href="/portfolio">استعرض المعرض كاملاً</Link>
            </Button>
          </div>

          <HomeFeaturedVideos />

        </div>
      </section>

      {/* Packages Preview (Including Beginner Starter Package) */}
      <section className="container mx-auto px-4 md:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-accent/10 text-accent text-xs font-semibold mb-3">
            <Layers className="w-3.5 h-3.5" />
            خطط واضحة
          </div>
          <h2 className="text-3xl md:text-4xl font-bold font-heading mb-4 text-foreground">
            الباقات والأسعار
          </h2>
          <p className="text-muted-foreground text-sm md:text-base leading-relaxed">
            باقات مرنة ومناسبة لاحتياجاتك، تبدأ من باقة المبتدئ لتسجيلك الأول وحتى أضخم المشاريع.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto items-stretch">
          
          {/* Package 1: Beginner Starter Pack */}
          <Card className="flex flex-col glass-card border-2 border-accent/70 hover:border-accent transition-all relative shadow-sm">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-emerald-500 text-white px-3 py-0.5 rounded-full text-[11px] font-bold tracking-wide shadow-xs">
              الأفضل للمبتدئين
            </div>
            <CardHeader className="pt-7">
              <CardTitle className="text-xl text-accent">باقة المبتدئ</CardTitle>
              <CardDescription className="text-xs">تلاوتك الأولى من الهاتف بجودة استديو</CardDescription>
              <div className="mt-4 flex items-baseline gap-1">
                <span className="text-4xl font-bold font-heading text-foreground">79</span>
                <span className="text-muted-foreground text-sm">ج.م</span>
              </div>
            </CardHeader>
            <CardContent className="flex-1">
              <ul className="space-y-2.5 text-xs text-foreground/90">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-3.5 w-3.5 text-accent shrink-0" />
                  <span>تنقية متقدمة لتسجيل الهاتف</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-3.5 w-3.5 text-accent shrink-0" />
                  <span>صدى قرآني خاشع ملائم لطبقتك</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-3.5 w-3.5 text-accent shrink-0" />
                  <span>فيديو ريلز 60 ثانية بالرسم العثماني</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-3.5 w-3.5 text-accent shrink-0" />
                  <span>عينة مجانية واستشارة هندسية</span>
                </li>
              </ul>
            </CardContent>
            <div className="p-5 pt-0 mt-auto">
              <Button className="w-full text-xs" variant="default" asChild>
                <Link href="/packages">التفاصيل والطلب</Link>
              </Button>
            </div>
          </Card>

          {/* Package 2: Clean Audio */}
          <Card className="flex flex-col glass-card border-border/80 hover:border-primary/40">
            <CardHeader>
              <CardTitle className="text-xl">تنظيف الصوت</CardTitle>
              <CardDescription className="text-xs">تنقية التلاوات الفردية والمساجد</CardDescription>
              <div className="mt-4 flex items-baseline gap-1">
                <span className="text-4xl font-bold font-heading text-foreground">99</span>
                <span className="text-muted-foreground text-sm">ج.م</span>
              </div>
            </CardHeader>
            <CardContent className="flex-1">
              <ul className="space-y-2.5 text-xs text-foreground/90">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-3.5 w-3.5 text-primary shrink-0" />
                  <span>إزالة الضوضاء والتشويش المحيط</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-3.5 w-3.5 text-primary shrink-0" />
                  <span>تحسين جودة الصوت ووضوح الحروف</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-3.5 w-3.5 text-primary shrink-0" />
                  <span>إضافة صدى قرآني موزون</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-3.5 w-3.5 text-primary shrink-0" />
                  <span>تسليم ملف عالي الدقة WAV / MP3</span>
                </li>
              </ul>
            </CardContent>
            <div className="p-5 pt-0 mt-auto">
              <Button className="w-full text-xs" variant="outline" asChild>
                <Link href="/packages">التفاصيل والطلب</Link>
              </Button>
            </div>
          </Card>

          {/* Package 3: Audio + Reels (Most Popular) */}
          <Card className="flex flex-col glass-card border-2 border-primary/50 shadow-elevated relative">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-accent text-accent-foreground px-3 py-0.5 rounded-full text-[11px] font-bold tracking-wide shadow-xs">
              الأكثر طلباً
            </div>
            <CardHeader className="pt-7">
              <CardTitle className="text-xl text-primary">صوت + ريلز 4K</CardTitle>
              <CardDescription className="text-xs">هندسة شاملة ومونتاج للمنصات الرقمية</CardDescription>
              <div className="mt-4 flex items-baseline gap-1">
                <span className="text-4xl font-bold font-heading text-foreground">199</span>
                <span className="text-muted-foreground text-sm">ج.م</span>
              </div>
            </CardHeader>
            <CardContent className="flex-1">
              <ul className="space-y-2.5 text-xs text-foreground/90">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-3.5 w-3.5 text-primary shrink-0" />
                  <span>تنقية وتحسين الصوت بأعلى دقة</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-3.5 w-3.5 text-primary shrink-0" />
                  <span>فيديو ريلز عمودي 4K (1-2 دقيقة)</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-3.5 w-3.5 text-primary shrink-0" />
                  <span>تزامن الآيات بالرسم العثماني</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-3.5 w-3.5 text-primary shrink-0" />
                  <span>جاهز فوراً للنشر على كافة المنصات</span>
                </li>
              </ul>
            </CardContent>
            <div className="p-5 pt-0 mt-auto">
              <Button className="w-full text-xs shadow-md" asChild>
                <Link href="/packages">التفاصيل والطلب</Link>
              </Button>
            </div>
          </Card>

          {/* Package 4: MAJD Royal Pro */}
          <Card className="flex flex-col bg-surface-elevated border-2 border-accent/80 shadow-gold relative manuscript-frame-gold">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-accent text-accent-foreground px-3.5 py-0.5 rounded-full text-[11px] font-extrabold tracking-wide shadow-xs">
              ✦ نخبة المشاريع ✦
            </div>
            <CardHeader className="pt-7">
              <div className="flex items-center justify-between">
                <CardTitle className="text-xl font-heading text-accent">باقة مَجْد الملكية</CardTitle>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-accent/20 text-accent border border-accent/30 font-sans">ROYAL PRO</span>
              </div>
              <CardDescription className="text-xs">المشاريع الكبرى، الختمات الكاملة، والقنوات الرسمية</CardDescription>
              <div className="mt-4 flex items-baseline gap-1">
                <span className="text-xl font-bold font-heading text-foreground">يحدد حسب المشروع</span>
              </div>
            </CardHeader>
            <CardContent className="flex-1">
              <ul className="space-y-2.5 text-xs text-foreground/90">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-3.5 w-3.5 text-accent shrink-0" />
                  <span>هندسة صوتية متقدمة متعددة التراكات 32-bit Float</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-3.5 w-3.5 text-accent shrink-0" />
                  <span>مكس وماستر احترافي لمعايير البث العالمية EBU R128</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-3.5 w-3.5 text-accent shrink-0" />
                  <span>إنتاج مرئي سينمائي 4K للختمة بخط مصحف المدينة</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-3.5 w-3.5 text-accent shrink-0" />
                  <span>هوية بصرية وإشراف مباشر من كبير مهندسي الصوت</span>
                </li>
              </ul>
            </CardContent>
            <div className="p-5 pt-0 mt-auto">
              <Button variant="accent" className="w-full text-xs shadow-md font-bold" asChild>
                <Link href="/contact">طلب عرض سعر مخصص</Link>
              </Button>
            </div>
          </Card>

        </div>
      </section>

      {/* Reciter Testimonials & Social Proof */}
      <section className="container mx-auto px-4 md:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold mb-3 border border-primary/20">
            <Star className="w-3.5 h-3.5 text-accent" />
            <span>آراء القرّاء</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold font-heading mb-3 text-foreground">
            تجارب قرّاء بدؤوا معنا من الصفر
          </h2>
          <p className="text-muted-foreground text-sm md:text-base leading-relaxed">
            قرّاء سجلوا تلاواتهم الأولى بهواتفهم من داخل منازلهم، وانطلقت مقاطعهم لتصل لآلاف المستمعين.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {[
            {
              quote: "كنت متردداً جداً في نشر صوتي وأظن أن تسجيلي بالآيفون غير صالح للنشر. استديو مجد حوّل المقطع إلى صوت استديو مذهل ونقي جداً مع صدى خاشع، ونشرت مقطع ريلز تجاوز 50 ألف مشاهدة!",
              author: "القارئ عبد الرحمن م.",
              title: "قارئ مبتدئ - باقة صوت + ريلز"
            },
            {
              quote: "خدمة العينة المجانية كانت السبب في اطمئناني. أرسلت 30 ثانية بهاتفي وسمعت الفرق قبل وبعد فذهلت! الأمانة والإتقان وسرعة التسليم فوق الممتازة.",
              author: "الشيخ أسامة ح.",
              title: "إمام مسجد وقارئ"
            },
            {
              quote: "تزامن الآيات بالرسم العثماني دقيق جداً والخلفيات مريحة وهادئة للعين تماماً. استديو مجد شريك لا غنى عنه لأي قارئ يبحث عن الاحترافية والجمال.",
              author: "القارئ محمد س.",
              title: "صانع محتوى قرآني"
            },
          ].map((item, idx) => (
            <div
              key={idx}
              className="glass-card rounded-2xl p-6 border border-border/80 flex flex-col justify-between hover:border-accent/40 transition-all duration-300"
            >
              <div className="space-y-3">
                <div className="flex items-center gap-1 text-accent">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-accent" />
                  ))}
                </div>
                <p className="text-xs sm:text-sm text-foreground/90 leading-relaxed italic">
                  «{item.quote}»
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-border/50">
                <h4 className="font-heading font-bold text-sm text-foreground">{item.author}</h4>
                <span className="text-[11px] text-muted-foreground">{item.title}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Study With Me Section ("خُد وقتك مع القرآن") */}
      <section className="container mx-auto px-4 md:px-8">
        <div className="relative rounded-3xl p-8 md:p-14 overflow-hidden border border-border/80 bg-gradient-to-br from-surface to-surface-secondary shadow-elevated">
          
          {/* Ambient spiritual radiance */}
          <div className="ambient-glow-circle -top-16 -right-16 w-80 h-80 bg-primary/15" />
          <div className="ambient-glow-circle -bottom-16 -left-16 w-80 h-80 bg-accent/15" />

          <div className="flex flex-col lg:flex-row items-center justify-between gap-10 relative z-10">
            
            <div className="max-w-2xl space-y-4 text-start">
              <div className="inline-flex items-center gap-2 text-xs font-semibold px-3 py-1 rounded-full bg-primary/10 text-primary border border-primary/20">
                <Clock className="h-3.5 w-3.5" />
                <span>ميزة خاصة ومجانية</span>
              </div>

              <h2 className="text-3xl md:text-4xl font-bold font-heading text-foreground">
                خُد وقتك مع القرآن
              </h2>

              <p className="font-quran text-xl md:text-2xl text-accent pt-1">
                «وَرَتِّلِ الْقُرْآنَ تَرْتِيلًا»
              </p>

              <p className="text-muted-foreground text-sm md:text-base leading-relaxed pt-1">
                مساحة هادئة تساعدك على تخصيص وقت هادئ لتلاوة القرآن، المراجعة، والتدبر بعيدًا عن المشتتات الرقمية. مزودة بمؤقت تركيز وتنبيه هادئ يعينك على وردك اليومي.
              </p>

              <div className="pt-4">
                <Button size="lg" asChild className="gap-2">
                  <Link href="/study-with-me">
                    <Clock className="h-4 w-4" />
                    <span>ابدأ جلستك مع القرآن</span>
                  </Link>
                </Button>
              </div>
            </div>

            {/* Apple-style minimalist timer preview block */}
            <div className="w-full max-w-sm glass-card rounded-2xl p-6 border border-border/80 flex flex-col items-center justify-center text-center shadow-subtle">
              <span className="text-xs text-muted-foreground mb-2">مؤقت جلسات الورد والتركيز</span>
              <span className="text-5xl font-mono font-bold tracking-widest text-foreground my-2" dir="ltr">
                25:00
              </span>
              <div className="flex items-center gap-2 mt-3 text-xs text-primary font-medium">
                <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                <span>تنبيه صوتي هادئ عند الانتهاء</span>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* Final Action CTA */}
      <section className="container mx-auto px-4 md:px-8 text-center pt-6">
        <div className="max-w-3xl mx-auto space-y-6">
          <h2 className="text-3xl md:text-5xl font-bold font-heading text-foreground leading-tight">
            عندك تلاوة مسجلة بالهاتف؟ <span className="text-primary">خلّينا نسمعها وننقيها مجاناً</span>.
          </h2>
          <p className="text-muted-foreground text-base md:text-lg max-w-xl mx-auto leading-relaxed">
            تواصل معنا مباشرة لنناقش تفاصيل تسجيلك، وسنساعدك في اختيار أنسب معالجة صوتية وإخراج مرئي يليق بتلاوتك.
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4 pt-4">
            <Button size="xl" asChild className="w-full sm:w-auto h-13 px-8 gap-2 shadow-md">
              <a
                href={`https://wa.me/${siteConfig.contact.whatsapp.replace(/\+/g, "")}?text=${encodeURIComponent("السلام عليكم، أرغب في إرسال عينة من تلاوتي لمراجعتها وهندستها صوتياً.")}`}
                target="_blank"
                rel="noreferrer"
              >
                <FaWhatsapp className="h-5 w-5 text-emerald-300" />
                <span>تواصل عبر واتساب (استشارة مجانية)</span>
              </a>
            </Button>
            <Button size="xl" variant="outline" asChild className="w-full sm:w-auto h-13 px-8">
              <Link href="/guide">اقرأ دليل المبتدئين للتسجيل</Link>
            </Button>
          </div>
        </div>
      </section>

    </div>
  );
}
