"use client";

import * as React from "react";
import { 
  Smartphone, Home, Sparkles, CheckCircle2, 
  Volume2, Mic, ArrowLeft, Heart, 
  HelpCircle, ShieldCheck
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { FaWhatsapp } from "react-icons/fa";

type GuideTab = "phone" | "acoustics" | "apps" | "vocal" | "checklist";

export function BeginnerStudioGuide() {
  const [activeTab, setActiveTab] = React.useState<GuideTab>("phone");
  const [checkedItems, setCheckedItems] = React.useState<Record<string, boolean>>({});

  const toggleCheck = (id: string) => {
    setCheckedItems(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const checklistItems = [
    { id: "quiet-room", title: "اخترت غرفة هادئة وأغلقت النوافذ وباب الغرفة تماماً" },
    { id: "turn-off-ac", title: "أطفأت المكيف والمروحة لمنع صوت الهواء المزعج" },
    { id: "phone-position", title: "الهاتف موضوع على حامل أو وسادة ثابتة (وليس في اليد مباشرة)" },
    { id: "distance", title: "المسافة بين فمك ومايكروفون الهاتف تقريباً 15 إلى 20 سم" },
    { id: "initial-silence", title: "سجلت 5 ثوانٍ من الصمت التام في بداية المقطع لمعايرة عزل الضوضاء" },
    { id: "warm-water", title: "شربت كوب ماء فاتر قبل البدء بنصف ساعة لتليين الأحبال الصوتية" },
  ];

  const completedCount = checklistItems.filter(i => checkedItems[i.id]).length;
  const progressPercent = Math.round((completedCount / checklistItems.length) * 100);

  return (
    <div className="w-full glass-card rounded-3xl p-6 sm:p-10 border border-border/80 shadow-elevated relative overflow-hidden">
      {/* Background glow highlights */}
      <div className="ambient-glow-circle -top-10 -right-10 w-80 h-80 bg-accent/15" />
      <div className="ambient-glow-circle -bottom-10 -left-10 w-80 h-80 bg-primary/10" />

      {/* Header section */}
      <div className="relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 pb-6 border-b border-border/60">
        <div>
          <div className="inline-flex items-center gap-2 py-1 px-3.5 rounded-full bg-accent/15 text-accent text-xs font-semibold mb-3 border border-accent/25">
            <Sparkles className="w-3.5 h-3.5" />
            <span>دليل القارئ المبتدئ الشامل</span>
          </div>
          <h3 className="text-2xl sm:text-3xl font-bold font-heading text-foreground">
            كيف تسجل تلاوتك الأولى <span className="text-primary">بأعلى جودة</span> من غرفتك؟
          </h3>
          <p className="text-sm text-muted-foreground mt-2 max-w-2xl leading-relaxed">
            لا تحتاج في بدايتك إلى استديو مكلف أو معدات بآلاف الجنيهات. بهاتفك المحمول وبعض الخطوات البسيطة، ستحصل على تسجيل خام نقي نحوله لك في الاستديو إلى تلاوة خاشعة كأنها سُجلت بأحدث المعدات العالمية.
          </p>
        </div>

        <Button asChild variant="outline" className="shrink-0 gap-2 border-accent/40 text-foreground hover:bg-surface-secondary">
          <Link href="/guide">
            <span>تصفح الدليل الكامل</span>
            <ArrowLeft className="w-4 h-4 text-accent" />
          </Link>
        </Button>
      </div>

      {/* Interactive Tabs Navigation */}
      <div className="relative z-10 flex items-center gap-2 overflow-x-auto pb-4 no-scrollbar">
        {[
          { id: "phone" as GuideTab, label: "التسجيل بالموبايل", icon: Smartphone },
          { id: "acoustics" as GuideTab, label: "العزل المنزلي الذكي", icon: Home },
          { id: "apps" as GuideTab, label: "تطبيقات مجانية ممتازة", icon: Mic },
          { id: "vocal" as GuideTab, label: "التهيئة الصوتية والنفس", icon: Heart },
          { id: "checklist" as GuideTab, label: `قائمة الفحص قبل التسجيل (${completedCount}/${checklistItems.length})`, icon: CheckCircle2 },
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 select-none shrink-0 border",
                isActive
                  ? "bg-primary text-primary-foreground border-primary shadow-xs"
                  : "bg-surface/70 hover:bg-surface text-muted-foreground hover:text-foreground border-border/60"
              )}
            >
              <Icon className={cn("w-4 h-4", isActive ? "text-accent" : "text-muted-foreground")} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab Contents */}
      <div className="relative z-10 mt-4">
        
        {/* Tab 1: Phone Recording Setup */}
        {activeTab === "phone" && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="p-5 rounded-2xl bg-surface/60 border border-border/70 flex flex-col justify-between">
              <div>
                <div className="h-10 w-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-4">
                  <Smartphone className="w-5 h-5" />
                </div>
                <h4 className="font-heading font-bold text-base mb-2 text-foreground">1. المسافة الذهبية</h4>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  اجعل الهاتف على بُعد <strong>15 إلى 20 سم</strong> (مقدار شبر يد) من فمك. الاقتراب الشديد يسبب تشبعاً وتضخماً غير مرغوب، والابتعاد الشديد يلتقط صدى الغرفة.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-border/50 text-[11px] text-accent font-medium">
                💡 نصيحة: تجنب التحدث مباشرة في مايك الهاتف، ضعه بزاوية مائلة قليلاً.
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-surface/60 border border-border/70 flex flex-col justify-between">
              <div>
                <div className="h-10 w-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-4">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <h4 className="font-heading font-bold text-base mb-2 text-foreground">2. ثبّت الهاتف وتجنب مسكه</h4>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  أكبر خطأ يقع فيه المبتدئ هو الإمساك بالهاتف بيده أثناء التلاوة، مما ينقل أصوات احتكاك الأصابع بالهيكل. ضع الهاتف على حامل أو كتاب أو وسادة على مستوى الصدر.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-border/50 text-[11px] text-accent font-medium">
                💡 الحل البديل: استخدم وسادة ناعمة تحت الهاتف لامتصاص الاهتزازات.
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-surface/60 border border-border/70 flex flex-col justify-between">
              <div>
                <div className="h-10 w-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-4">
                  <Volume2 className="w-5 h-5" />
                </div>
                <h4 className="font-heading font-bold text-base mb-2 text-foreground">3. سر الـ 5 ثواني صمت</h4>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  اضغط تسجيل وانتظر <strong>5 ثوانٍ كاملة في صمت تام</strong> قبل أن تبدأ بالاستعاذة والبسملة. هذه الثواني الخمس هي كنز لمهندس الصوت لبناء خريطة الضوضاء وتنقيتها بالكامل!
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-border/50 text-[11px] text-accent font-medium">
                💡 تساعدنا في تنقية صوتك بنسبة 100% دون التأثير على نبرتك.
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Smart Acoustic Hacks */}
        {activeTab === "acoustics" && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="p-5 rounded-2xl bg-surface/60 border border-border/70">
              <span className="text-2xl mb-3 block">🚪</span>
              <h4 className="font-heading font-bold text-base mb-2 text-foreground">حيلة خزانة الملابس (The Wardrobe Hack)</h4>
              <p className="text-xs text-muted-foreground leading-relaxed">
                سجل وأنت تنظر إلى خزانة ملابس مفتوحة مليئة بالملابس الشتوية أو الأقمشة! الملابس تمتص ارتداد الصوت والصوت الرنان أفضل بكثير من الجدران الخرسانية، وتعطيك عزلاً مشابهاً لعزل الاستديوهات.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-surface/60 border border-border/70">
              <span className="text-2xl mb-3 block">🛋️</span>
              <h4 className="font-heading font-bold text-base mb-2 text-foreground">الستائر والسجاد بدلاً من الغرف الفارغة</h4>
              <p className="text-xs text-muted-foreground leading-relaxed">
                تجنب تماماً التسجيل في غرفة فارغة أو مبلطة بلا سجاد؛ لأن الصوت سينعكس كصدى مزعج يصعب فصله. الغرف المفروشة والمحاطة بستائر ثقيلة هي الأفضل على الإطلاق.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-surface/60 border border-border/70">
              <span className="text-2xl mb-3 block">🌙</span>
              <h4 className="font-heading font-bold text-base mb-2 text-foreground">أفضل توقيت للتسجيل (الفجر والسحر)</h4>
              <p className="text-xs text-muted-foreground leading-relaxed">
                وقت السحر وقبل أو بعد صلاة الفجر هو التوقيت الذهبي لتسجيل التلاوات: هدوء تام في الشوارع، انعدام لأصوات السيارات والمارة، وبركة وسكينة وخشوع ينعكس مباشرة على التلاوة.
              </p>
            </div>
          </div>
        )}

        {/* Tab 3: Recommended Free Apps */}
        {activeTab === "apps" && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="p-5 rounded-2xl bg-surface/60 border border-border/70">
              <div className="flex items-center justify-between mb-3">
                <span className="font-heading font-bold text-base text-foreground">Dolby On</span>
                <span className="text-[11px] font-semibold text-accent bg-accent/15 px-2 py-0.5 rounded">iOS / Android</span>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed mb-3">
                تطبيق مجاني ممتاز يسجل بصيغة Lossless عالية الدقة ويحتوي على معالجة مدمجة تقلل الضجيج وتثبت مستويات الصوت تلقائياً.
              </p>
              <div className="text-[11px] text-primary font-semibold">ممتاز للمبتدئين بدون أي إعدادات معقدة.</div>
            </div>

            <div className="p-5 rounded-2xl bg-surface/60 border border-border/70">
              <div className="flex items-center justify-between mb-3">
                <span className="font-heading font-bold text-base text-foreground">Apple Voice Memos</span>
                <span className="text-[11px] font-semibold text-primary bg-primary/15 px-2 py-0.5 rounded">iPhone فقط</span>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed mb-3">
                مسجل آيفون الرسمي. افتح: الإعدادات &gt; المذكرات الصوتية &gt; جودة الصوت &gt; اختر (Lossless دون فقدان). ثم سجل بوضوح تام.
              </p>
              <div className="text-[11px] text-primary font-semibold">يعطي تسجيل 48kHz مذهل ونقي جداً.</div>
            </div>

            <div className="p-5 rounded-2xl bg-surface/60 border border-border/70">
              <div className="flex items-center justify-between mb-3">
                <span className="font-heading font-bold text-base text-foreground">RecForge II</span>
                <span className="text-[11px] font-semibold text-emerald-600 bg-emerald-500/10 px-2 py-0.5 rounded">Android فقط</span>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed mb-3">
                أقوى تطبيق للأندرويد يتيح التسجيل بصيغة WAV 24-bit مع التحكم الكامل في حساسية المايك (Gain) لتفادي تشويش التسجيلات العالية.
              </p>
              <div className="text-[11px] text-primary font-semibold">يوصى به من قبل مهندسي الصوت المحترفين.</div>
            </div>
          </div>
        )}

        {/* Tab 4: Vocal & Breath Preparation */}
        {activeTab === "vocal" && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="p-5 rounded-2xl bg-surface/60 border border-border/70">
              <h4 className="font-heading font-bold text-base mb-2 text-foreground">🫁 التنفس البطني (الحجابي)</h4>
              <p className="text-xs text-muted-foreground leading-relaxed">
                خذ نفساً عميقاً من بطنك وليس من صدرك. هذا يمنحك نفساً أطول لقراءة الآيات الطويلة بأريحية تامة دون انقطاع، ويجعل نبرة صوتك أكثر عمقاً وثباتاً وخشوعاً.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-surface/60 border border-border/70">
              <h4 className="font-heading font-bold text-base mb-2 text-foreground">☕ المشروبات الصديقة للتلاوة</h4>
              <p className="text-xs text-muted-foreground leading-relaxed">
                اشرب ماءً فاتراً (وليس مثلجاً) مضافاً إليه ملعقة صغيرة من عسل النحل. تجنب تماماً الحليب ومشتقات الألبان والسكريات قبل التسجيل لأنها تزيد من لزوجة الحلق والبلغم.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-surface/60 border border-border/70">
              <h4 className="font-heading font-bold text-base mb-2 text-foreground">📖 اختيار الآيات المناسبة لطبقتك</h4>
              <p className="text-xs text-muted-foreground leading-relaxed">
                ابدأ بسورة تحفظها عن ظهر قلب وتتقن أحكام تجويدها ومخارج حروفها جيداً (مثل سورة الملك، الرحمن، أو الفجر). التلاوة براحة نفسية هي نصف جمال الصوت.
              </p>
            </div>
          </div>
        )}

        {/* Tab 5: Interactive Checklist */}
        {activeTab === "checklist" && (
          <div className="p-5 sm:p-7 rounded-2xl bg-surface/70 border border-border/80">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <div>
                <h4 className="font-heading font-bold text-lg text-foreground">قائمة التجهيز قبل أن تضغط زر التسجيل</h4>
                <p className="text-xs text-muted-foreground mt-1">علّم على النقاط التي جهزتها لضمان خروج التلاوة بأعلى جودة ممكنة</p>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <div className="text-end">
                  <div className="text-xs font-semibold text-foreground">جاهزية التسجيل: {progressPercent}%</div>
                  <div className="text-[10px] text-muted-foreground">{completedCount} من {checklistItems.length} مكتمل</div>
                </div>
                <div className="w-16 h-2 rounded-full bg-surface-secondary overflow-hidden">
                  <div 
                    className="h-full bg-accent transition-all duration-300"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {checklistItems.map((item) => {
                const isChecked = !!checkedItems[item.id];
                return (
                  <div
                    key={item.id}
                    onClick={() => toggleCheck(item.id)}
                    className={cn(
                      "flex items-start gap-3 p-3.5 rounded-xl border transition-all cursor-pointer select-none",
                      isChecked 
                        ? "bg-accent/10 border-accent/40 text-foreground"
                        : "bg-surface/50 border-border/60 hover:border-border text-muted-foreground"
                    )}
                  >
                    <div className={cn(
                      "h-5 w-5 rounded-md flex items-center justify-center shrink-0 mt-0.5 border transition-colors",
                      isChecked ? "bg-accent text-accent-foreground border-accent" : "border-muted-foreground/40 bg-surface"
                    )}>
                      {isChecked && <CheckCircle2 className="w-3.5 h-3.5" />}
                    </div>
                    <span className="text-xs sm:text-sm leading-relaxed">{item.title}</span>
                  </div>
                );
              })}
            </div>

            {progressPercent === 100 && (
              <div className="mt-6 p-4 rounded-xl bg-primary/10 border border-primary/20 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-3 text-start">
                  <CheckCircle2 className="w-6 h-6 text-primary shrink-0" />
                  <div>
                    <h5 className="font-heading font-bold text-sm text-foreground">أنت جاهز تماماً لتسجيل تلاوتك الآن!</h5>
                    <p className="text-xs text-muted-foreground mt-0.5">سجل بهدوء، ثم أرسل لنا المقطع لنقوم بالهندسة الصوتية والتنقية.</p>
                  </div>
                </div>
                <Button size="sm" asChild className="shrink-0 gap-2">
                  <a
                    href={`https://wa.me/${siteConfig.contact.whatsapp.replace(/\+/g, "")}?text=${encodeURIComponent("السلام عليكم، قمت بتسجيل تلاوة قرآنية وأرغب في مراجعتها وهندستها صوتياً.")}`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <FaWhatsapp className="w-4 h-4 text-emerald-300" />
                    <span>أرسل تسجيلك الآن</span>
                  </a>
                </Button>
              </div>
            )}
          </div>
        )}

      </div>

      {/* Reassurance Banner for Beginners */}
      <div className="relative z-10 mt-8 pt-6 border-t border-border/60 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-start">
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-xl bg-accent/15 text-accent flex items-center justify-center shrink-0">
            <HelpCircle className="w-5 h-5" />
          </div>
          <div>
            <h5 className="font-heading font-bold text-sm text-foreground">خائف من جودة تسجيلك أو محتار كيف تبدأ؟</h5>
            <p className="text-xs text-muted-foreground mt-0.5">تواصل معنا وسنوجهك خطوة بخطوة مجاناً وبكل رحابة صدر.</p>
          </div>
        </div>

        <Button size="sm" variant="outline" asChild className="gap-2 border-accent/40 text-foreground">
          <a
            href={`https://wa.me/${siteConfig.contact.whatsapp.replace(/\+/g, "")}?text=${encodeURIComponent("السلام عليكم، أنا قارئ مبتدئ وأود استشارتكم في طريقة تسجيل تلاوتي الأولى.")}`}
            target="_blank"
            rel="noreferrer"
          >
            <FaWhatsapp className="w-3.5 h-3.5 text-emerald-500" />
            <span>استشارة مجانية للمبتدئين</span>
          </a>
        </Button>
      </div>

    </div>
  );
}
