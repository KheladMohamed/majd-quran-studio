import { siteConfig } from "@/config/site";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ShieldCheck, Heart, Mic, Presentation, Sparkles, Award, Cpu } from "lucide-react";

export const metadata = {
  title: `من نحن | ${siteConfig.name}`,
  description: "الجودة في خدمة كلام الله. تعرف على استديو مجد للقرآن الكريم وقيمنا في إنتاج التلاوات.",
};

export default function AboutPage() {
  return (
    <div className="container mx-auto px-4 md:px-8 py-12 md:py-20 relative overflow-hidden">
      {/* Ambient background glows */}
      <div className="ambient-glow-circle top-10 right-1/4 w-96 h-96 bg-primary/10" />
      <div className="ambient-glow-circle bottom-20 left-1/4 w-80 h-80 bg-accent/10" />

      <div className="max-w-4xl mx-auto relative z-10">
        
        {/* Header story */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold mb-4 border border-primary/20">
            <Sparkles className="w-3.5 h-3.5" />
            <span>رسالتنا وفلسفتنا الفنية</span>
          </div>

          <h1 className="text-4xl md:text-5xl font-bold font-heading mb-6 text-foreground leading-tight">
            الجودة في خدمة <span className="text-primary">كلام الله</span>.
          </h1>

          <p className="text-base md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            نحن في استديو مجد نؤمن بأن القرآن الكريم يستحق أسمى مستويات الإتقان الفني. كرسنا خبراتنا التقنية في الهندسة الصوتية والإخراج المرئي لتمكين القرّاء وصناع المحتوى من إيصال تلاواتهم بنقاء وخشوع يليق بقدسية كتاب الله.
          </p>
        </div>

        {/* Mission & Values Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          
          <div className="glass-card p-8 rounded-3xl border border-border/80 shadow-subtle hover:shadow-elevated transition-all duration-300">
            <div className="h-14 w-14 bg-primary/10 text-primary rounded-2xl flex items-center justify-center mb-6 border border-primary/20">
              <ShieldCheck className="h-7 w-7" />
            </div>
            <h3 className="text-2xl font-bold mb-3 font-heading text-foreground">رسالتنا</h3>
            <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
              تمكين القرّاء والمؤسسات القرآنية من تقديم تلاوات القرآن الكريم بأفضل صورة صوتية وبصرية للمستمعين في جميع أنحاء العالم، وتوفير بيئة إنتاج تقنية موثوقة تعفي القارئ من عناء التفاصيل المعقدة ليركز بكليته على الخشوع والترتيل.
            </p>
          </div>

          <div className="glass-card p-8 rounded-3xl border border-border/80 shadow-subtle hover:shadow-elevated transition-all duration-300">
            <div className="h-14 w-14 bg-accent/15 text-accent rounded-2xl flex items-center justify-center mb-6 border border-accent/20">
              <Heart className="h-7 w-7" />
            </div>
            <h3 className="text-2xl font-bold mb-3 font-heading text-foreground">قيمنا</h3>
            <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
              الإتقان، الأمانة، وحسن التعاون. نتعامل مع كل تسجيل كأنه مشروعنا الأهم، وندرك عظم المسؤولية عند التعامل مع آيات الذكر الحكيم، فلا نتهاون في أدق تفاصيل النقاء والمخارج والضبط اللغوي.
            </p>
          </div>

        </div>

        {/* Why Choose Us & Technical Standards */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold font-heading mb-10 text-center text-foreground">
            لماذا تختار استديو مجد؟
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            <div className="flex items-start gap-4 p-6 glass-card rounded-2xl border border-border/80">
              <div className="h-12 w-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                <Mic className="h-6 w-6" />
              </div>
              <div>
                <h4 className="font-heading font-bold text-lg mb-2 text-foreground">تخصص حصري في التلاوات</h4>
                <p className="text-xs md:text-sm text-muted-foreground leading-relaxed">
                  تركيزنا موجه بالكامل نحو هندسة القرآن الكريم، مما يمنحنا دراية عميقة بأساليب الصدى الملائم لمقامات التلاوة وطبيعة الصوت البشري في الخشوع.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-6 glass-card rounded-2xl border border-border/80">
              <div className="h-12 w-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                <Presentation className="h-6 w-6" />
              </div>
              <div>
                <h4 className="font-heading font-bold text-lg mb-2 text-foreground">حلول إنتاج متكاملة من الألف إلى الياء</h4>
                <p className="text-xs md:text-sm text-muted-foreground leading-relaxed">
                  من فحص جودة الميكروفون المبدئي وتنقية التسجيل الخام وحتى إخراج فيديو 4K بالرسم العثماني ونشره على منصات التواصل.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-6 glass-card rounded-2xl border border-border/80">
              <div className="h-12 w-12 rounded-xl bg-accent/15 text-accent flex items-center justify-center shrink-0">
                <Cpu className="h-6 w-6" />
              </div>
              <div>
                <h4 className="font-heading font-bold text-lg mb-2 text-foreground">معالجة صوتية 32-bit Float</h4>
                <p className="text-xs md:text-sm text-muted-foreground leading-relaxed">
                  نستخدم أحدث خوارزميات الذكاء الصوتي والهندسة الرقمية لترميم التسجيلات وإزالة التشويش دون الإضرار بنبرة الصوت الحقيقية للقارئ.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-6 glass-card rounded-2xl border border-border/80">
              <div className="h-12 w-12 rounded-xl bg-accent/15 text-accent flex items-center justify-center shrink-0">
                <Award className="h-6 w-6" />
              </div>
              <div>
                <h4 className="font-heading font-bold text-lg mb-2 text-foreground">دقة الرسم العثماني ومراجعة الآيات</h4>
                <p className="text-xs md:text-sm text-muted-foreground leading-relaxed">
                  نولي عناية قصوى لمراجعة كتابة الآيات ومطابقتها لمصحف المدينة النبوية الشريفة لضمان خلو أي فيديو قرآني من الأخطاء الإملائية.
                </p>
              </div>
            </div>

          </div>
        </div>

        {/* Bottom Banner */}
        <div className="text-center glass-card p-10 md:p-14 rounded-3xl border border-border/80 shadow-elevated relative overflow-hidden">
          <div className="ambient-glow-circle top-0 right-1/2 translate-x-1/2 w-64 h-64 bg-primary/10" />
          
          <h3 className="text-2xl md:text-3xl font-bold mb-4 font-heading text-foreground relative z-10">
            انضم إلى القرّاء الذين يثقون باستديو مجد
          </h3>
          <p className="text-muted-foreground text-sm md:text-base max-w-xl mx-auto mb-8 leading-relaxed relative z-10">
            سواء كان لديك تسجيل شخصي على الهاتف تريد تنقيته، أو ترغب في إنتاج مصحف مرتل كامل، فريقنا يسعد بمساعدتك في كل خطوة.
          </p>
          <Button size="xl" asChild className="px-8 shadow-md relative z-10">
            <Link href="/contact">تواصل معنا لمناقشة تلاوتك</Link>
          </Button>
        </div>

      </div>
    </div>
  );
}
