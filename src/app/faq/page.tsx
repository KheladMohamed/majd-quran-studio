import { siteConfig } from "@/config/site";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { HelpCircle, MessageSquare } from "lucide-react";
import Link from "next/link";

export const metadata = {
  title: `الأسئلة الشائعة | ${siteConfig.name}`,
  description: "إجابات على الأسئلة الشائعة حول خدمات استديو مجد، طرق إرسال الملفات، وأوقات التسليم.",
};

const faqs = [
  {
    q: "أنا قارئ مبتدئ وأسجل بهاتفي المحمول فقط، هل سينجح ذلك؟",
    a: "نعم بالتأكيد 100%! ميكروفونات الهواتف الذكية الحديثة تمتلك حساسية ممتازة. السر كله يكمن في معالجة التسجيل في الاستديو: نقوم بعزل صدى الغرفة وضوضاء الشارع بتقنيات الذكاء الصوتي (Spectral AI)، ونضيف الصدى القرآني الموزون وموازنة الترددات، لتخرج تلاوتك كأنها سُجلت في استديو احترافي مجهز.",
  },
  {
    q: "هل تقدمون فحصاً أو عينة تجريبية مجانية للمبتدئين قبل الدفع؟",
    a: "نعم! نحن نقدم خدمة «الفحص والعينة المجانية للمبتدئين». يمكنك إرسال مقطع صوتي مدته 30 ثانية بهاتفك عبر واتساب، وسيقوم مهندس الصوت بتقديم تقرير فني مجاني مع مقطع تجريبي مسموع يوضح لك كيف سيصبح صوتك بعد الهندسة، دون أي التزام مالي.",
  },
  {
    q: "هل الهندسة الصوتية والصدى يغيران نبرة صوتي الحقيقية؟",
    a: "أبداً. مبدؤنا الأساسي هو الحفاظ على الهوية الصوتية الطبيعية للقارئ وخشوع التلاوة. نحن لا نستخدم أدوات تعديل النغمة المصطنعة (Auto-tune)، بل نزيل الشوائب ونبرز دفء صوتك وجمال مخارج حروفك بالصدى الموزون المتناغم مع مقام القراءة.",
  },
  {
    q: "كيف أتفادى الصدى وتشويش الغرفة بأقل التكاليف؟",
    a: "ننصح دائماً باتباع «حيلة خزانة الملابس»: افتح دولاب ملابسك وسجل باتجاه الملابس الشتوية أو الأقمشة، فهي تمتص ارتداد الصوت بشكل مذهل. كما يُفضل إطفاء المكيف والمروحة أثناء التسجيل، واختيار وقت السحر أو الفجر لهدوء المحيط الخارجي.",
  },
  {
    q: "كيف يمكنني إرسال الملفات الصوتية إليكم؟",
    a: "يمكنك رفع الملفات الصوتية عبر Google Drive أو Dropbox أو WeTransfer أو أي خدمة رفع ملفات أخرى، ثم مشاركة الرابط معنا عبر واتساب أو من خلال نموذج التواصل في الموقع. إذا كان حجم الملف صغيراً، يمكنك إرساله مباشرة كمستند (Document) على واتساب للحفاظ على جودته.",
  },
  {
    q: "ما هي الصيغ المدعومة للملفات الصوتية؟",
    a: "ندعم جميع الصيغ الشائعة مثل WAV, MP3, M4A, AIFF, FLAC. نفضل دائماً استلام الملفات بصيغة WAV (24-bit / 48kHz) إن أمكن للحصول على أقصى نقاء، كما نتعامل باحترافية مع تسجيلات MP3 عالية الجودة (320kbps).",
  },
  {
    q: "ما الفرق بين تنظيف الصوت والهندسة الصوتية الكاملة؟",
    a: "تنظيف الصوت (Audio Cleanup) يركز على إزالة الضوضاء المحيطة، صوت المكيف، طنين الكهرباء، وأصوات النفس الشديدة. أما الهندسة الصوتية الكاملة (المكس والماسترينج) فتشمل التنظيف بالإضافة إلى موازنة الترددات (EQ)، إضافة الصدى القرآني الموزون (Reverb) المتناغم مع المقام، وتعديل الضغط الديناميكي لتصبح التلاوة ذات هيبة ودفء.",
  },
  {
    q: "كم يستغرق تسليم العمل؟",
    a: "تختلف مدة التسليم حسب نوع الباقة وحجم العمل: باقة تنظيف الصوت تستغرق عادة من 24 إلى 48 ساعة. باقة صوت + ريلز تستغرق من يومين إلى 3 أيام عمل. أما المشاريع الكبيرة والختمات فيتم وضع جدول زمني دوري متفق عليه مسبقاً مع القارئ.",
  },
  {
    q: "هل يمكنني طلب تعديلات بعد استلام العمل؟",
    a: "نعم بالتأكيد! رضا القارئ عن خروج كلام الله بأجمل صورة هو غايتنا الأساسية. نقدم تعديلات مجانية مدرجة في كل باقة (تعديل واحد لباقة التنظيف، وتعديلين لباقة الريلز) لضبط مستوى الصدى أو خط الآيات.",
  },
  {
    q: "ما هي طرق الدفع المتاحة؟",
    a: "نقبل الدفع عبر إنستاباي (InstaPay)، المحافظ الإلكترونية (فودافون كاش وغيرها في مصر)، التحويل البنكي المباشر، ولعملائنا من خارج مصر نوفر التحويل الدولي وWestern Union وغيرها من القنوات السهلة.",
  },
];

export default function FAQPage() {
  return (
    <div className="container mx-auto px-4 md:px-8 py-12 md:py-20 relative overflow-hidden">
      {/* Ambient background glows */}
      <div className="ambient-glow-circle top-10 left-1/4 w-96 h-96 bg-primary/10" />
      <div className="ambient-glow-circle bottom-20 right-1/4 w-80 h-80 bg-accent/10" />

      <div className="max-w-3xl mx-auto relative z-10">
        
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold mb-4 border border-primary/20">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>إجابات واضحة لجميع تساؤلاتك</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold font-heading text-foreground mb-6 leading-tight">
            الأسئلة الشائعة
          </h1>
          <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
            جمعنا هنا إجابات تفصيلية لأكثر الأسئلة تكراراً حول خطوات العمل، الجودة، والتسليم لمساعدتك في اتخاذ القرار بكل ثقة.
          </p>
        </div>

        {/* Refined Glass Accordion */}
        <div className="glass-card rounded-3xl p-6 md:p-10 border border-border/80 shadow-elevated mb-16">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="text-base md:text-lg font-heading font-semibold text-foreground">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-sm md:text-base text-muted-foreground leading-relaxed">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        {/* Still Have Questions CTA */}
        <div className="glass-card rounded-3xl p-8 md:p-10 border border-border/80 text-center shadow-subtle">
          <h3 className="text-2xl font-bold font-heading text-foreground mb-3">
            لم تجد إجابة لاستفسارك؟
          </h3>
          <p className="text-muted-foreground text-sm md:text-base mb-6 max-w-md mx-auto leading-relaxed">
            فريق استديو مجد متاح دائماً للإجابة على جميع استفساراتك الفنية وتقديم النصيحة لتسجيلك.
          </p>
          <Button size="xl" asChild className="px-8 shadow-md gap-2">
            <Link href="/contact">
              <MessageSquare className="w-4 h-4" />
              <span>تواصل معنا الآن</span>
            </Link>
          </Button>
        </div>

      </div>
    </div>
  );
}
