"use client";

import * as React from "react";
import { Cpu, Award, Sliders, Sparkles, Layers, CheckCircle2 } from "lucide-react";

const standards = [
  {
    icon: Cpu,
    title: "ترميم صوتي 32-bit Float",
    desc: "نستخدم محركات معالجة غير مضغوطة تسمح بترميم الترددات الخافتة واستعادة الدفء الطبيعي لصوت القارئ دون أي تشويه رقمي.",
    tag: "Audio Engine"
  },
  {
    icon: Sparkles,
    title: "تنقية ذكية بطيف الترددات (Spectral AI)",
    desc: "فصل جراحي لصوت القارئ عن ضوضاء الشارع، المكيفات، وضجيج الأجهزة عبر خوارزميات iZotope RX المتطورة عالمياً.",
    tag: "iZotope RX 11"
  },
  {
    icon: Sliders,
    title: "معايير بث عالمية (-14 LUFS)",
    desc: "ماسترينج احترافي يضمن ثبات وقوة مستوى الصوت عند الاستماع بالسماعات أو في السيارة، ومتوافق مع خوارزميات يوتيوب والمنصات.",
    tag: "EBU R128 / LUFS"
  },
  {
    icon: Layers,
    title: "رسم عثماني معتمد (مجمع الملك فهد)",
    desc: "نعتمد خط مصحف المدينة النبوية الشريفة مع ضبط دقيق لعلامات الوقف والتشكيل وتزامن حرفي دقيق مع صوت القارئ.",
    tag: "خط مصحف المدينة"
  },
];

const gearList = [
  { name: "Universal Audio Apollo", role: "معالجات الصوت التناظرية DSP" },
  { name: "iZotope RX 11 Advanced", role: "أقوى برمجيات تنقية الصوت العالمية" },
  { name: "FabFilter Pro Mastering", role: "موازنة الترددات والماسترينج الهادئ" },
  { name: "DaVinci Resolve Studio", role: "مونتاج وإخراج فيديوهات 4K سينمائية" },
  { name: "Neumann & Shure Mics", role: "معايير نقاء التسجيل الإذاعي" },
  { name: "Cubase Pro 13", role: "محطة هندسة التلاوات متعددة المسارات" },
];

export function StudioStandards() {
  return (
    <div className="w-full relative">
      <div className="text-center max-w-2xl mx-auto mb-12">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold mb-3 border border-primary/20">
          <Award className="w-3.5 h-3.5" />
          <span>المعايير الفنية للاستديو</span>
        </div>
        <h3 className="text-3xl md:text-4xl font-bold font-heading text-foreground mb-3">
          أحدث التقنيات لخدمة <span className="text-accent">كلام الله</span>
        </h3>
        <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
          سواء كان تسجيلك الأول بهاتفك المحمول أو في استديو، يمر عملك عبر أحدث البرمجيات الهندسية لضمان أقصى درجات النقاء والخشوع.
        </p>
      </div>

      {/* Grid of core standards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {standards.map((s, i) => {
          const Icon = s.icon;
          return (
            <div
              key={i}
              className="glass-card rounded-2xl p-6 border border-border/80 flex flex-col justify-between hover:border-accent/50 transition-all duration-300"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="h-11 w-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] font-bold text-accent bg-accent/10 px-2 py-0.5 rounded border border-accent/20">
                    {s.tag}
                  </span>
                </div>
                <h4 className="font-heading font-bold text-base text-foreground mb-2">
                  {s.title}
                </h4>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {s.desc}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-border/50 flex items-center gap-1.5 text-[11px] text-accent font-medium">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>معيار أساسي في كافة الباقات</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Studio software & hardware marquee bar */}
      <div className="rounded-2xl p-6 bg-surface/70 border border-border/70 backdrop-blur-md">
        <div className="text-center mb-4">
          <span className="text-xs text-muted-foreground font-semibold">
            البرمجيات والعتاد المعتمد في إنتاج تلاواتك
          </span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {gearList.map((gear, idx) => (
            <div
              key={idx}
              className="p-3 rounded-xl bg-surface/80 border border-border/50 flex flex-col items-center text-center shadow-2xs hover:border-accent/40 transition-colors"
            >
              <span className="text-xs font-bold text-foreground font-heading">{gear.name}</span>
              <span className="text-[10px] text-muted-foreground mt-0.5">{gear.role}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
