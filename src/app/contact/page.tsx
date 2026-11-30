"use client";

import * as React from "react";
import { Suspense } from "react";
import { siteConfig } from "@/config/site";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Phone, Mail, Sparkles, MessageSquare } from "lucide-react";
import { FaYoutube, FaFacebook, FaInstagram, FaWhatsapp } from "react-icons/fa";
import { useSearchParams } from "next/navigation";

function ContactForm() {
  const searchParams = useSearchParams();
  const defaultService = searchParams?.get("service") || "";
  const defaultPackage = searchParams?.get("package") || "";

  const [formData, setFormData] = React.useState({
    name: "",
    contactMethod: "",
    service: defaultService,
    package: defaultPackage,
    details: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // WhatsApp Handoff
    const message = `السلام عليكم ورحمة الله وبركاته،
أرغب في الاستفسار والطلب من استديو مجد للقرآن الكريم:
- الاسم: ${formData.name}
- وسيلة التواصل: ${formData.contactMethod}
- الخدمة المطلوبة: ${formData.service || "غير محدد"}
- الباقة المقترحة: ${formData.package || "غير محدد"}
- تفاصيل التلاوة والمشروع:
${formData.details}`;

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${siteConfig.contact.whatsapp.replace(/\+/g, "")}?text=${encodedMessage}`;
    
    window.open(whatsappUrl, "_blank");
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 glass-card p-6 md:p-10 rounded-3xl border border-border/80 shadow-elevated">
      <div className="flex items-center gap-2 mb-2 pb-4 border-b border-border/50">
        <div className="h-9 w-9 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
          <MessageSquare className="h-4 w-4" />
        </div>
        <div>
          <h3 className="font-heading font-bold text-lg text-foreground">
            نموذج تفاصيل الطلب
          </h3>
          <p className="text-xs text-muted-foreground">
            املأ البيانات وسنجهز رسالة مباشرة عبر واتساب لسرعة الرد
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <Label htmlFor="name" className="text-xs font-semibold text-foreground">
            الاسم الكامل للقارئ أو ممثل الجهة *
          </Label>
          <Input
            id="name"
            name="name"
            required
            value={formData.name}
            onChange={handleChange}
            placeholder="مثال: الشيخ أحمد مصطفى"
            className="rounded-xl"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="contactMethod" className="text-xs font-semibold text-foreground">
            رقم الهاتف أو البريد الإلكتروني *
          </Label>
          <Input
            id="contactMethod"
            name="contactMethod"
            required
            value={formData.contactMethod}
            onChange={handleChange}
            placeholder="مثال: +2010... أو name@domain.com"
            className="rounded-xl"
            dir="ltr"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <Label htmlFor="service" className="text-xs font-semibold text-foreground">
            نوع الخدمة الأساسية
          </Label>
          <select 
            id="service" 
            name="service" 
            value={formData.service} 
            onChange={handleChange}
            className="flex h-11 w-full rounded-xl border border-border/80 bg-surface-secondary/40 px-4 py-2.5 text-sm text-foreground ring-offset-background transition-all duration-200 focus:bg-surface focus-visible:outline-none focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/20"
          >
            <option value="">اختر الخدمة (اختياري)</option>
            {siteConfig.services.map(s => (
              <option key={s.id} value={s.title}>{s.title}</option>
            ))}
          </select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="package" className="text-xs font-semibold text-foreground">
            الباقة المفضلة
          </Label>
          <select 
            id="package" 
            name="package" 
            value={formData.package} 
            onChange={handleChange}
            className="flex h-11 w-full rounded-xl border border-border/80 bg-surface-secondary/40 px-4 py-2.5 text-sm text-foreground ring-offset-background transition-all duration-200 focus:bg-surface focus-visible:outline-none focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/20"
          >
            <option value="">اختر الباقة (اختياري)</option>
            <option value="باقة المبتدئ (تلاوتك الأولى)">باقة المبتدئ - تلاوتك الأولى (79 ج.م)</option>
            <option value="تنظيف وهندسة الصوت">تنظيف وهندسة الصوت (99 ج.م)</option>
            <option value="صوت + فيديو ريلز 4K">صوت + فيديو ريلز 4K (199 ج.م)</option>
            <option value="Majd Pro">Majd Pro (مشاريع كبرى)</option>
            <option value="طلب مخصص">طلب مخصص / استشارة مجانية</option>
          </select>
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="details" className="text-xs font-semibold text-foreground">
          تفاصيل التسجيل والملاحظات *
        </Label>
        <Textarea 
          id="details" 
          name="details" 
          required 
          value={formData.details} 
          onChange={handleChange}
          placeholder="اكتب تفاصيل طلبك: مدة التسجيل، اسم السورة أو الآيات، هل تم التسجيل بهاتف أم مايك استديو، وأي تفضيلات خاصة للصدى أو الإخراج المرئي."
          className="min-h-[130px] rounded-xl"
        />
      </div>

      <div className="pt-2">
        <Button type="submit" size="xl" className="w-full text-base h-13 gap-2 shadow-md">
          <FaWhatsapp className="h-5 w-5 text-emerald-300" />
          <span>إرسال تفاصيل الطلب عبر واتساب</span>
        </Button>
      </div>

      <p className="text-xs text-center text-muted-foreground leading-relaxed pt-2">
        سيتم تجهيز رسالة منظمة بكافة تفاصيل طلبك وفتح محادثة واتساب الرسمية معنا فوراً.
      </p>
    </form>
  );
}

export default function ContactPage() {
  return (
    <div className="container mx-auto px-4 md:px-8 py-12 md:py-20 relative overflow-hidden">
      {/* Ambient background glows */}
      <div className="ambient-glow-circle top-10 right-1/4 w-96 h-96 bg-primary/10" />
      <div className="ambient-glow-circle bottom-20 left-1/4 w-80 h-80 bg-accent/10" />

      {/* Header */}
      <div className="text-center max-w-2xl mx-auto mb-16 relative z-10">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold mb-4 border border-primary/20">
          <Sparkles className="w-3.5 h-3.5" />
          <span>تواصل مباشر واستجابة سريعة</span>
        </div>
        <h1 className="text-4xl md:text-5xl font-bold font-heading text-foreground mb-6 leading-tight">
          تواصل معنا
        </h1>
        <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
          يسعدنا استقبال استفساراتك وتسجيلاتك. املأ النموذج أدناه أو تواصل معنا مباشرة عبر واتساب لبدء التعاون الفني.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 md:gap-12 max-w-5xl mx-auto relative z-10">
        
        {/* Contact info column */}
        <div className="lg:col-span-1 space-y-6">
          <div className="glass-card p-6 md:p-8 rounded-3xl border border-border/80 shadow-subtle space-y-8">
            <div>
              <h3 className="font-bold font-heading text-xl text-foreground mb-4">
                معلومات الاتصال
              </h3>
              <ul className="space-y-4 text-sm text-muted-foreground">
                <li className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="text-xs text-muted-foreground block">واتساب / هاتف:</span>
                    <a
                      href={`https://wa.me/${siteConfig.contact.whatsapp.replace(/\+/g, "")}`}
                      target="_blank"
                      rel="noreferrer"
                      className="font-medium text-foreground hover:text-primary transition-colors"
                      dir="ltr"
                    >
                      {siteConfig.contact.whatsapp}
                    </a>
                  </div>
                </li>

                <li className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="text-xs text-muted-foreground block">البريد الإلكتروني:</span>
                    <a
                      href={`mailto:${siteConfig.contact.email}`}
                      className="font-medium text-foreground hover:text-primary transition-colors"
                    >
                      {siteConfig.contact.email}
                    </a>
                  </div>
                </li>
              </ul>
            </div>
            
            <div className="pt-6 border-t border-border/60">
              <h4 className="font-bold font-heading text-base text-foreground mb-4">
                قنواتنا ومنصاتنا
              </h4>
              <div className="flex gap-3">
                <a
                  href={siteConfig.contact.youtube}
                  target="_blank"
                  rel="noreferrer"
                  className="h-11 w-11 rounded-xl bg-surface-secondary/70 hover:bg-primary hover:text-white border border-border/40 flex items-center justify-center text-muted-foreground transition-all duration-200"
                  aria-label="YouTube"
                >
                  <FaYoutube className="h-5 w-5" />
                </a>
                <a
                  href={siteConfig.contact.facebook}
                  target="_blank"
                  rel="noreferrer"
                  className="h-11 w-11 rounded-xl bg-surface-secondary/70 hover:bg-primary hover:text-white border border-border/40 flex items-center justify-center text-muted-foreground transition-all duration-200"
                  aria-label="Facebook"
                >
                  <FaFacebook className="h-5 w-5" />
                </a>
                <a
                  href={siteConfig.contact.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="h-11 w-11 rounded-xl bg-surface-secondary/70 hover:bg-primary hover:text-white border border-border/40 flex items-center justify-center text-muted-foreground transition-all duration-200"
                  aria-label="Instagram"
                >
                  <FaInstagram className="h-5 w-5" />
                </a>
                <a
                  href={`https://wa.me/${siteConfig.contact.whatsapp.replace(/\+/g, "")}`}
                  target="_blank"
                  rel="noreferrer"
                  className="h-11 w-11 rounded-xl bg-surface-secondary/70 hover:bg-primary hover:text-white border border-border/40 flex items-center justify-center text-muted-foreground transition-all duration-200"
                  aria-label="WhatsApp"
                >
                  <FaWhatsapp className="h-5 w-5" />
                </a>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-surface-secondary/40 border border-border/50 text-xs text-muted-foreground leading-relaxed">
              💡 <strong className="text-foreground">نصيحة للتسجيل:</strong> يمكنك إرسال تسجيلك عبر أي خدمة سحابية (Google Drive, Dropbox, WeTransfer) برابط مباشر لنتمكن من فحصه بأعلى دقة.
            </div>
          </div>
        </div>

        {/* Contact Form column */}
        <div className="lg:col-span-2">
          <Suspense fallback={<div className="h-[460px] flex items-center justify-center glass-card rounded-3xl border border-border/80">جاري تحميل النموذج...</div>}>
            <ContactForm />
          </Suspense>
        </div>

      </div>
    </div>
  );
}
