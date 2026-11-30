import { siteConfig } from "@/config/site";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckCircle2, XCircle, Sparkles, HelpCircle, Smartphone, ArrowLeft, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { FreeEvaluationCard } from "@/components/FreeEvaluationCard";

export const metadata = {
  title: `الباقات والأسعار | ${siteConfig.name}`,
  description: "تعرف على باقات استديو مجد للقرآن الكريم، من باقة المبتدئ الأولى وتنظيف الصوت وحتى إنتاج الختمات والمشاريع الكبيرة.",
};

const packages = [
  {
    id: "beginner",
    name: "باقة المبتدئ (تلاوتك الأولى)",
    price: "79",
    currency: "ج.م",
    badge: "الأفضل للمبتدئين",
    badgeColor: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border-emerald-500/30",
    description: "صُممت خصيصاً للقارئ الذي يسجل تلاوته الأولى بالهاتف ويريد إطلاقها باحترافية.",
    features: [
      "تنقية متقدمة لتسجيل الهاتف المحمول وعزل صوت الغرفة",
      "إضافة صدى قرآني خاشع ملائم لطبقة صوتك ومقام التلاوة",
      "فيديو ريلز عمودي بدقة عالية (60 ثانية) بالرسم العثماني",
      "عينة تجريبية مجانية قبل اعتماد العمل نهائياً",
      "استشارة وتوجيه فني من مهندس الصوت لتسجيلاتك القادمة",
    ],
    limitations: [
      "مخصصة للتسجيلات حتى 3 دقائق",
      "تعديلان مجانيان شاملان",
    ],
    popular: false,
    cta: "طلب باقة المبتدئ الأولى",
    isCustom: false,
    highlight: true,
  },
  {
    id: "basic",
    name: "تنظيف وهندسة الصوت",
    price: "99",
    currency: "ج.م",
    badge: null,
    badgeColor: "",
    description: "الخيار الأمثل لتنقية التلاوات الفردية والتسجيلات المسجدية بجودة نقية.",
    features: [
      "إزالة الضوضاء والتشويش المحيط بنسبة تصل إلى 95%",
      "تحسين جودة الصوت ونقاء مخارج الحروف وترميم الترددات",
      "إضافة صدى قرآني موزون (حسب الطلب والرغبة)",
      "تسليم ملف صوتي عالي الدقة (WAV 24-bit / MP3 320k)",
    ],
    limitations: [
      "بحد أقصى 10 دقائق للتسجيل",
      "تعديل واحد مجاني شامل",
    ],
    popular: false,
    cta: "طلب باقة تنظيف الصوت",
    isCustom: false,
    highlight: false,
  },
  {
    id: "standard",
    name: "صوت + فيديو ريلز 4K",
    price: "199",
    currency: "ج.م",
    badge: "الأكثر طلباً",
    badgeColor: "bg-accent text-accent-foreground",
    description: "هندسة صوتية شاملة مع مونتاج فيديو قصير مخصص لزيادة التفاعل والانتشار.",
    features: [
      "تنقية وتحسين الصوت بأعلى دقة ومعالجة 32-bit Float",
      "مكس وماسترينج للتلاوة بأجواء خاشعة لمعايير البث",
      "فيديو ريلز عمودي بدقة 4K (1-2 دقيقة) جاهز للمنصات",
      "تزامن دقيق لكتابة الآيات بخط مصحف المدينة العثماني",
      "جاهز فوراً للنشر على Instagram Reels, TikTok, YouTube Shorts",
    ],
    limitations: [
      "تعديلان مجانيان شاملان",
    ],
    popular: true,
    cta: "طلب باقة صوت + ريلز",
    isCustom: false,
    highlight: false,
  },
  {
    id: "pro",
    name: "باقة مَجْد الملكية (Royal Pro)",
    price: "يحدد حسب المشروع",
    currency: "",
    badge: "المشاريع الكبرى",
    badgeColor: "bg-accent/20 text-accent border border-accent/40",
    description: "المشاريع الكبرى، الختمات الكاملة، وإدارة القنوات الرسمية للقرّاء.",
    features: [
      "هندسة صوتية متقدمة متعددة الطبقات والتراكات",
      "مكس وماسترينج احترافي لمعايير البث الإذاعي (LUFS)",
      "إنتاج مرئي سينمائي للختمة وتصميم فواصل وسور كاملة",
      "هوية بصرية مخصصة ومصغرات احترافية للقناة",
      "أولوية قصوى في التنفيذ وجلسات مراجعة مستمرة",
      "تسليم كافة السور بالصيغ الخام والمضغوطة المؤرشفة",
    ],
    limitations: [],
    popular: false,
    cta: "طلب عرض سعر مخصص",
    isCustom: true,
    highlight: false,
  },
];

export default function PackagesPage() {
  return (
    <div className="container mx-auto px-4 md:px-8 py-12 md:py-20 relative overflow-hidden">
      {/* Ambient background glows */}
      <div className="ambient-glow-circle top-10 left-1/4 w-96 h-96 bg-primary/10" />
      <div className="ambient-glow-circle bottom-20 right-1/4 w-80 h-80 bg-accent/10" />

      {/* Header section */}
      <div className="text-center max-w-3xl mx-auto mb-16 relative z-10">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-accent/10 text-accent text-xs font-semibold mb-4 border border-accent/20">
          <Sparkles className="w-3.5 h-3.5" />
          <span>شفافية في التسعير وجودة لا تهاون فيها</span>
        </div>
        <h1 className="text-4xl md:text-5xl font-bold font-heading text-foreground mb-6 leading-tight">
          الباقات والأسعار
        </h1>
        <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
          باقات مرنة صُممت بعناية لتلبي احتياجات كل قارئ: من أول تلاوة تسجلها بهاتفك في غرفتك وحتى إنتاج الختمات والمشاريع القرآنية الكبرى.
        </p>

        {/* Reassurance Banner */}
        <div className="mt-6 inline-flex items-center gap-2 py-1.5 px-4 rounded-full bg-surface-secondary/80 border border-border/80 text-xs text-foreground font-medium">
          <ShieldCheck className="w-4 h-4 text-accent" />
          <span>ضمان الرضا 100%: فحص وعينة تجريبية مجانية لكل قارئ مبتدئ قبل أي التزام!</span>
        </div>
      </div>

      {/* Pricing cards grid (4 columns) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto items-stretch relative z-10">
        {packages.map((pkg) => (
          <Card 
            key={pkg.id} 
            className={`flex flex-col relative transition-all duration-300 ${
              pkg.popular 
                ? 'border-2 border-primary shadow-elevated scale-100 lg:scale-105 z-10 glass-card' 
                : pkg.highlight
                  ? 'border-2 border-accent/70 shadow-md glass-card bg-surface/90'
                  : pkg.isCustom
                    ? 'bg-surface-elevated border border-border/80 shadow-md'
                    : 'glass-card border-border/80 hover:border-primary/40'
            }`}
          >
            {pkg.badge && (
              <div className={`absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 px-3 py-0.5 rounded-full text-xs font-bold tracking-wide shadow-xs border ${pkg.badgeColor}`}>
                {pkg.badge}
              </div>
            )}
            
            <CardHeader className={pkg.badge ? "pt-7" : ""}>
              <div className="flex items-center justify-between">
                <CardTitle className={`text-xl font-heading ${pkg.highlight ? "text-accent" : pkg.isCustom ? "text-primary" : "text-foreground"}`}>
                  {pkg.name}
                </CardTitle>
              </div>

              <CardDescription className="text-xs mt-1.5 leading-relaxed min-h-[38px]">
                {pkg.description}
              </CardDescription>

              <div className="mt-5 flex items-baseline gap-1.5">
                <span className={`font-bold font-heading ${pkg.isCustom ? "text-xl text-foreground" : "text-4xl text-foreground"}`}>
                  {pkg.price}
                </span>
                {pkg.currency && (
                  <span className="text-muted-foreground text-xs font-sans">{pkg.currency}</span>
                )}
              </div>
            </CardHeader>
            
            <CardContent className="flex-1">
              <div className="space-y-5">
                <div>
                  <h4 className="text-[11px] font-semibold uppercase tracking-wider mb-3 text-foreground/80">
                    المزايا المشمولة:
                  </h4>
                  <ul className="space-y-2.5 text-xs">
                    {pkg.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-2 text-foreground/90 leading-relaxed">
                        <CheckCircle2 className={`h-3.5 w-3.5 shrink-0 mt-0.5 ${pkg.highlight ? "text-accent" : pkg.isCustom ? "text-accent" : "text-primary"}`} />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {pkg.limitations.length > 0 && (
                  <div className="pt-3 border-t border-border/50">
                    <h4 className="text-[10px] font-semibold mb-2 text-muted-foreground">ملاحظات:</h4>
                    <ul className="space-y-1.5 text-[11px]">
                      {pkg.limitations.map((limit, i) => (
                        <li key={i} className="flex items-start gap-1.5 text-muted-foreground">
                          <XCircle className="h-3 w-3 shrink-0 mt-0.5 opacity-60" />
                          <span>{limit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </CardContent>
            
            <div className="p-5 md:p-6 pt-0 mt-auto">
              <Button 
                className="w-full text-xs shadow-sm" 
                variant={pkg.highlight ? "default" : pkg.isCustom ? "accent" : pkg.popular ? "default" : "outline"}
                asChild
              >
                <Link href={`/contact?package=${encodeURIComponent(pkg.name)}`}>
                  {pkg.cta}
                </Link>
              </Button>
            </div>
          </Card>
        ))}
      </div>

      {/* Free Sample Evaluation Interactive Card */}
      <div className="mt-20 max-w-5xl mx-auto relative z-10">
        <FreeEvaluationCard />
      </div>

      {/* Beginner Guide Promotion Box */}
      <div className="mt-16 glass-card rounded-3xl p-8 border border-border/80 flex flex-col md:flex-row items-center justify-between gap-6 max-w-4xl mx-auto relative z-10">
        <div className="space-y-2 text-center md:text-start">
          <div className="inline-flex items-center gap-1.5 text-xs text-accent font-semibold">
            <Smartphone className="w-4 h-4" />
            <span>تسجل لأول مرة في حياتك؟</span>
          </div>
          <h3 className="font-heading font-bold text-xl text-foreground">
            تصفح دليل القارئ المبتدئ للتسجيل بالهاتف
          </h3>
          <p className="text-xs md:text-sm text-muted-foreground max-w-lg leading-relaxed">
            تعلم أسرار العزل المنزلي المجاني، ضبط مسافة المايك، وتطبيقات التسجيل المجانية الموصى بها لتضمن أعلى جودة تسجيل ممكنة.
          </p>
        </div>

        <Button asChild variant="outline" className="shrink-0 gap-2 border-accent/40 text-foreground">
          <Link href="/guide">
            <span>فتح دليل المبتدئين</span>
            <ArrowLeft className="w-4 h-4 text-accent" />
          </Link>
        </Button>
      </div>
      
      {/* Custom Consultation CTA */}
      <div className="mt-12 glass-card rounded-3xl p-8 md:p-12 border border-border/80 text-center max-w-4xl mx-auto relative z-10 shadow-elevated">
        <div className="h-12 w-12 rounded-2xl bg-accent/15 text-accent flex items-center justify-center mx-auto mb-4">
          <HelpCircle className="w-6 h-6" />
        </div>
        <h3 className="text-2xl md:text-3xl font-bold font-heading text-foreground mb-4">
          هل تخطط لمشروع ختمة أو إنتاج خاص؟
        </h3>
        <p className="text-muted-foreground text-sm md:text-base max-w-xl mx-auto mb-8 leading-relaxed">
          يسعدنا تقديم استشارة فنية مجانية وتصميم باقة تلائم أهدافك وميزانيتك، مع إمكانية تجربة عينة صوتية أولية مجانية.
        </p>
        <Button size="xl" asChild className="px-8 shadow-md">
          <Link href="/contact">تواصل معنا للاستشارة المجانية</Link>
        </Button>
      </div>
    </div>
  );
}
