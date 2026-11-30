"use client";

import * as React from "react";
import { Sparkles, ShieldCheck, Headphones, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";
import { FaWhatsapp } from "react-icons/fa";

export function FreeEvaluationCard() {
  const [reciterName, setReciterName] = React.useState("");
  const [surahName, setSurahName] = React.useState("");
  const [deviceUsed, setDeviceUsed] = React.useState("آيفون / أندرويد");

  const generateWhatsAppLink = () => {
    const text = `السلام عليكم ورحمة الله وبركاته،
أود الاستفادة من خدمة *التقييم والعينة التجريبية المجانية للمبتدئين* في استديو مجد.
- القارئ: ${reciterName || "قارئ مبتدئ"}
- السورة أو المقطع: ${surahName || "تلاوة قرآنية"}
- جهاز التسجيل: ${deviceUsed}

سأقوم بإرسال مقطع صوتي (30 ثانية) لتجريبه وهندسته صوتياً.`;
    return `https://wa.me/${siteConfig.contact.whatsapp.replace(/\+/g, "")}?text=${encodeURIComponent(text)}`;
  };

  return (
    <div className="w-full relative rounded-3xl overflow-hidden border-2 border-accent/50 bg-gradient-to-br from-surface via-surface-secondary to-surface-elevated p-6 sm:p-10 shadow-elevated manuscript-frame-gold islamic-star-pattern">
      {/* Decorative aura */}
      <div className="ambient-glow-circle -top-12 -left-12 w-80 h-80 bg-accent/20" />
      <div className="ambient-glow-circle -bottom-12 -right-12 w-80 h-80 bg-primary/25" />

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        
        {/* Pitch and reassurance */}
        <div className="lg:col-span-7 space-y-4 text-start">
          <div className="inline-flex items-center gap-2 py-1 px-3.5 rounded-full bg-accent/20 text-accent text-xs font-bold border border-accent/30 shadow-xs">
            <Sparkles className="w-3.5 h-3.5" />
            <span>ميزة خاصة ومجانية 100% للمبتدئين</span>
          </div>

          <h3 className="text-2xl sm:text-4xl font-bold font-heading text-foreground leading-tight">
            اختبر تلاوتك مجاناً مع <span className="text-primary">مهندس الصوت</span>
          </h3>

          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
            متردد بخصوص جودة تسجيلك؟ لا تقلق! أرسل لنا عينة صوتية مدتها <strong>30 ثانية</strong> من تلاوتك بهاتفك المحمول، وسيقوم مهندس الصوت المتخصص بفحصها وتطبيق الهندسة الصوتية عليها وإرسال عينة مسموعة لك قبل وبعد مجاناً تماماً دون أي التزام مالي!
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            <div className="flex items-center gap-2.5 text-xs text-foreground/90 font-medium">
              <CheckCircle2 className="w-4 h-4 text-accent shrink-0" />
              <span>فحص مجاني لنقاء الصوت وعزل الغرفة</span>
            </div>
            <div className="flex items-center gap-2.5 text-xs text-foreground/90 font-medium">
              <CheckCircle2 className="w-4 h-4 text-accent shrink-0" />
              <span>عينة مسموعة بعد إزالة الضوضاء والصدى</span>
            </div>
            <div className="flex items-center gap-2.5 text-xs text-foreground/90 font-medium">
              <CheckCircle2 className="w-4 h-4 text-accent shrink-0" />
              <span>نصائح مباشرة لتطوير مكان التسجيل</span>
            </div>
            <div className="flex items-center gap-2.5 text-xs text-foreground/90 font-medium">
              <CheckCircle2 className="w-4 h-4 text-accent shrink-0" />
              <span>بدون أي شروط أو دفع مسبق</span>
            </div>
          </div>
        </div>

        {/* Quick form / Action card */}
        <div className="lg:col-span-5 glass-card rounded-2xl p-6 border border-border/80 shadow-subtle flex flex-col gap-4">
          <div className="flex items-center gap-2.5 pb-2 border-b border-border/60">
            <Headphones className="w-5 h-5 text-accent" />
            <span className="font-heading font-bold text-sm text-foreground">
              طلب الفحص والعينة المجانية
            </span>
          </div>

          <div className="space-y-3">
            <div>
              <label className="text-xs font-medium text-foreground block mb-1">اسمك الكريم (أو كنيتك):</label>
              <input
                type="text"
                value={reciterName}
                onChange={(e) => setReciterName(e.target.value)}
                placeholder="مثال: القارئ أحمد عبد الله"
                className="w-full text-xs px-3 py-2 rounded-xl bg-surface border border-border focus:outline-none focus:border-accent transition-colors"
              />
            </div>

            <div>
              <label className="text-xs font-medium text-foreground block mb-1">السورة المسجلة:</label>
              <input
                type="text"
                value={surahName}
                onChange={(e) => setSurahName(e.target.value)}
                placeholder="مثال: سورة الفجر / سورة الملك"
                className="w-full text-xs px-3 py-2 rounded-xl bg-surface border border-border focus:outline-none focus:border-accent transition-colors"
              />
            </div>

            <div>
              <label className="text-xs font-medium text-foreground block mb-1">جهاز التسجيل المستخدم:</label>
              <select
                value={deviceUsed}
                onChange={(e) => setDeviceUsed(e.target.value)}
                className="w-full text-xs px-3 py-2 rounded-xl bg-surface border border-border focus:outline-none focus:border-accent transition-colors"
              >
                <option value="هاتف آيفون (Voice Memos)">هاتف آيفون (Voice Memos)</option>
                <option value="هاتف أندرويد (تطبيق التسجيل)">هاتف أندرويد (تطبيق التسجيل)</option>
                <option value="مايكروفون USB اقتصادي">مايكروفون USB اقتصادي</option>
                <option value="مايك كوندنسر / كارت صوت">مايك كوندنسر / كارت صوت</option>
                <option value="جهاز تسجيل خارجي (Zoom / Tascam)">جهاز تسجيل خارجي (Zoom / Tascam)</option>
              </select>
            </div>
          </div>

          <Button size="lg" asChild className="w-full gap-2 shadow-md mt-2">
            <a
              href={generateWhatsAppLink()}
              target="_blank"
              rel="noreferrer"
            >
              <FaWhatsapp className="w-4 h-4 text-emerald-300" />
              <span>إرسال العينة عبر واتساب (مجاناً)</span>
            </a>
          </Button>

          <p className="text-[11px] text-center text-muted-foreground flex items-center justify-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5 text-accent" />
            <span>نحافظ على خصوصية تسجيلاتك ولن تُنشر مطلقاً</span>
          </p>
        </div>

      </div>
    </div>
  );
}
