import { siteConfig } from "@/config/site";
import { BeginnerStudioGuide } from "@/components/BeginnerStudioGuide";
import { FreeEvaluationCard } from "@/components/FreeEvaluationCard";
import { StudioStandards } from "@/components/StudioStandards";
import { Button } from "@/components/ui/button";
import { 
  Sparkles, Smartphone, ArrowLeft, Mic, 
  HelpCircle, Heart, Zap 
} from "lucide-react";
import Link from "next/link";
import { FaWhatsapp } from "react-icons/fa";

export const metadata = {
  title: `دليل القارئ المبتدئ لتسجيل القرآن الكريم | ${siteConfig.name}`,
  description: "دليل عملي تفصيلي للقرّاء المبتدئين: كيف تسجل تلاوتك الأولى بهاتفك المحمول بأعلى نقاء وجودة استديو، ونصائح العزل والتطبيقات المجانية.",
};

export default function BeginnerGuidePage() {
  return (
    <div className="container mx-auto px-4 md:px-8 py-12 md:py-20 relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="ambient-glow-circle top-10 right-1/4 w-96 h-96 bg-primary/10" />
      <div className="ambient-glow-circle bottom-20 left-1/4 w-80 h-80 bg-accent/10" />

      {/* Hero Header */}
      <div className="text-center max-w-3xl mx-auto mb-16 relative z-10">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent/15 text-accent text-xs font-semibold mb-4 border border-accent/25">
          <Sparkles className="w-4 h-4" />
          <span>الدليل المجاني الشامل للمبتدئين</span>
        </div>

        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-heading text-foreground mb-6 leading-tight">
          دليل تسجيل تلاوتك الأولى <span className="text-primary">بجودة استديو عالمي</span>
        </h1>

        <p className="text-base md:text-xl text-muted-foreground leading-relaxed">
          خطوات عملية مبسطة وضعها مهندسو الصوت في استديو مجد لتمكين كل قارئ مبتدئ من تسجيل كلام الله بأعلى نقاء ممكن بهاتفه المحمول من داخل غرفته، دون الحاجة لشراء معدات باهظة.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 mt-8">
          <Button size="lg" asChild className="gap-2 shadow-md">
            <a
              href={`https://wa.me/${siteConfig.contact.whatsapp.replace(/\+/g, "")}?text=${encodeURIComponent("السلام عليكم، اطلعت على دليل المبتدئين وأرغب في مراجعة تسجيل تلاوتي مجاناً.")}`}
              target="_blank"
              rel="noreferrer"
            >
              <FaWhatsapp className="w-4 h-4 text-emerald-300" />
              <span>فحص تسجيلك مجاناً عبر واتساب</span>
            </a>
          </Button>
          <Button size="lg" variant="outline" asChild>
            <Link href="/packages">
              <span>عرض باقة المبتدئين</span>
              <ArrowLeft className="w-4 h-4 me-1" />
            </Link>
          </Button>
        </div>
      </div>

      {/* Encouragement message box for beginner reciters */}
      <div className="max-w-4xl mx-auto mb-16 relative z-10 p-6 md:p-8 rounded-3xl bg-gradient-to-r from-primary/10 via-surface to-accent/10 border border-primary/20 shadow-subtle text-center">
        <Heart className="w-8 h-8 text-primary mx-auto mb-3" />
        <h2 className="text-xl md:text-2xl font-bold font-heading text-foreground mb-2">
          رسالة تشجيع لكل قارئ في بداية طريقه
        </h2>
        <p className="text-sm md:text-base text-muted-foreground leading-relaxed max-w-2xl mx-auto">
          «كبار القرّاء الذين تستمع إليهم اليوم بدؤوا بتسجيلات متواضعة في بيوتهم. جمال التلاوة يبدأ بالإخلاص والخشوع وحسن الأداء، ونحن في استديو مجد نتكفل بكل التفاصيل التقنية من تنقية الصوت والصدى الموزون والمونتاج لتبلغ تلاوتك قلوب المستمعين بأبهى صورة.»
        </p>
      </div>

      {/* The 4-step Journey for Beginners */}
      <div className="max-w-5xl mx-auto mb-20 relative z-10">
        <div className="text-center mb-12">
          <span className="text-xs font-bold text-accent uppercase tracking-wider block mb-2">الرحلة في 4 محطات</span>
          <h2 className="text-3xl font-bold font-heading text-foreground">
            كيف يتحول تسجيل هاتفك إلى عمل استديو فاخر؟
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {[
            {
              step: "01",
              title: "سجّل بهاتفك",
              desc: "افتح تطبيق التسجيل في غرفتك، واتبع نصائح العزل السهلة الموضحة بالأسفل وسجل بدون قلق.",
              icon: Smartphone
            },
            {
              step: "02",
              title: "أرسل الملف الخام",
              desc: "أرسل لنا التسجيل كمستند على واتساب دون الحاجة لأي برامج تعديل أو خبرة هندسية.",
              icon: Mic
            },
            {
              step: "03",
              title: "عينة مجانية + مكس",
              desc: "نزيل الضوضاء ونعالج الصوت ونرسل لك عينة مسموعة لتشهد التحول الهائل في نقاء الصوت.",
              icon: Zap
            },
            {
              step: "04",
              title: "فيديو ريلز جاهز",
              desc: "تستلم تلاوتك بصيغة استديو صافية + فيديو عمودي بدقة 4K بالرسم العثماني جاهز للنشر الفوري.",
              icon: Sparkles
            },
          ].map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="glass-card rounded-2xl p-6 border border-border/80 flex flex-col justify-between relative group hover:border-primary/50 transition-all"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-3xl font-bold font-mono text-primary/30 group-hover:text-primary transition-colors">
                      {item.step}
                    </span>
                    <div className="h-10 w-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>
                  <h3 className="font-heading font-bold text-lg text-foreground mb-2">
                    {item.title}
                  </h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Interactive Tabs Guide Widget */}
      <div className="max-w-5xl mx-auto mb-20 relative z-10">
        <BeginnerStudioGuide />
      </div>

      {/* Free Sample Evaluation Interactive Card */}
      <div className="max-w-5xl mx-auto mb-20 relative z-10">
        <FreeEvaluationCard />
      </div>

      {/* Studio Standards & Technology */}
      <div className="max-w-5xl mx-auto mb-20 relative z-10">
        <StudioStandards />
      </div>

      {/* Beginner FAQ Section */}
      <div className="max-w-3xl mx-auto mb-16 relative z-10">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold mb-3">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>أسئلة تهم كل قارئ مبتدئ</span>
          </div>
          <h2 className="text-3xl font-bold font-heading text-foreground">
            إجابات لاستفساراتك الأولى
          </h2>
        </div>

        <div className="space-y-4">
          {[
            {
              q: "هل حقاً يمكن أن يخرج تسجيل الهاتف المحمول بجودة استديو؟",
              a: "نعم تماماً! ميكروفونات الهواتف الحديثة (مثل iPhone والأجهزة الرائدة) ممتازة في التقاط الترددات الصوتية. المشكلة الأساسية التي يعاني منها المبتدئ هي صدى الغرفة والضوضاء المحيطة. في استديو مجد، نستخدم خوارزميات الذكاء الصوتي (Spectral Denoising) لترميم الصوت وعزل التشويش بدقة تامة، ثم نضيف الصدى القرآني الموزون ليبدو التسجيل وكأنه تم في استديو احترافي."
            },
            {
              q: "أنا خائف من أن يغير التعديل الهندسي من صوتي الحقيقي؟",
              a: "فلسفتنا في استديو مجد هي الحفاظ على الهوية الصوتية الطبيعية للقارئ. نحن لا نغير نبرتك إطلاقاً، بل نزيل العوائق الصوتية (الضوضاء والخشخشة) ونوازن الترددات لتبرز دفء صوتك وخشوعه، تماماً كما يتم في تسجيلات كبار القرّاء في الحرمين الشريفين."
            },
            {
              q: "ما هي أفضل باقة أبدأ بها كقارئ يسجل لأول مرة؟",
              a: "ننصح دائماً بـ «باقة المبتدئ / تلاوتك الأولى» أو باقة «صوت + ريلز». ستحصل على ملف صوتي نقي بالإضافة إلى فيديو ريلز قصير بالرسم العثماني تنشره على حساباتك (تيك توك، إنستغرام، يوتيوب شورتس) لتختبر تفاعل الجمهور وتبدأ ببناء جمهورك القرآني."
            },
            {
              q: "ماذا لو لم يعجبني مستوى الصدى أو التعديل بعد الاستلام؟",
              a: "رضاك التام هو الأساس لدينا. تشتمل باقاتنا على جولات تعديل مجانية بالكامل. يمكنك ببساطة طلب تقليل الصدى أو زيادته أو تعديل طريقة عرض الآيات وسنقوم بضبطها حتى ترضى تماماً عن العمل."
            },
          ].map((faq, i) => (
            <div key={i} className="glass-card rounded-2xl p-6 border border-border/80">
              <h3 className="font-heading font-bold text-base text-foreground mb-2 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-accent" />
                <span>{faq.q}</span>
              </h3>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed ps-4">
                {faq.a}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom CTA */}
      <div className="max-w-3xl mx-auto text-center relative z-10 pt-8">
        <h2 className="text-2xl sm:text-4xl font-bold font-heading text-foreground mb-4">
          جاهز لتجربة تلاوتك الأولى معنا؟
        </h2>
        <p className="text-sm sm:text-base text-muted-foreground mb-8">
          تواصل معنا الآن عبر واتساب وسنرشدك ونجيب على كل أسئلتك خطوة بخطوة.
        </p>
        <Button size="xl" asChild className="gap-2 shadow-md">
          <a
            href={`https://wa.me/${siteConfig.contact.whatsapp.replace(/\+/g, "")}?text=${encodeURIComponent("السلام عليكم، قرأت دليل المبتدئين وأود بدء العمل على تلاوتي الأولى.")}`}
            target="_blank"
            rel="noreferrer"
          >
            <FaWhatsapp className="w-5 h-5 text-emerald-300" />
            <span>ابدأ الآن واستشر مهندس الصوت</span>
          </a>
        </Button>
      </div>

    </div>
  );
}
