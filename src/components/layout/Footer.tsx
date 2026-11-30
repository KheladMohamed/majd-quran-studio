import Link from "next/link";
import { Phone, Mail, Lock } from "lucide-react";
import { FaYoutube, FaFacebook, FaInstagram, FaWhatsapp } from "react-icons/fa";
import { siteConfig } from "@/config/site";

export function Footer() {
  return (
    <footer className="bg-surface border-t border-border/80 transition-colors duration-200">
      {/* Top Subtle Atmospheric Accent Line */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-accent/30 to-transparent" />

      <div className="container mx-auto px-4 md:px-8 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8">
          
          {/* Studio Brand & Mission */}
          <div className="lg:col-span-2 space-y-5">
            <Link href="/" className="inline-flex items-center gap-3 group">
              <div className="h-10 w-10 rounded-xl bg-primary/10 dark:bg-primary/20 border border-primary/20 flex items-center justify-center text-primary group-hover:scale-105 transition-transform">
                <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" stroke="currentColor" strokeWidth="2">
                  <path d="M12 2v20M17 5v14M7 9v6M2 11v2M22 11v2" strokeLinecap="round" />
                </svg>
              </div>
              <div>
                <span className="font-heading font-bold text-xl text-foreground block leading-tight">
                  {siteConfig.name}
                </span>
                <span className="text-xs text-accent font-medium">
                  {siteConfig.nameEn}
                </span>
              </div>
            </Link>

            <p className="text-muted-foreground text-sm leading-relaxed max-w-sm">
              {siteConfig.description}
            </p>

            {/* Availability status badge */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-surface-secondary/70 border border-border/60 text-xs text-foreground">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span>متاح لاستقبال المشاريع والتسجيلات القرآنية</span>
            </div>

            {/* Social Media Channels */}
            <div className="flex items-center gap-3 pt-2">
              <a
                href={siteConfig.contact.youtube}
                target="_blank"
                rel="noreferrer"
                className="h-10 w-10 rounded-xl bg-surface-secondary/60 hover:bg-primary hover:text-white border border-border/40 flex items-center justify-center text-muted-foreground transition-all duration-200"
                aria-label="YouTube"
              >
                <FaYoutube className="h-4 w-4" />
              </a>
              <a
                href={siteConfig.contact.facebook}
                target="_blank"
                rel="noreferrer"
                className="h-10 w-10 rounded-xl bg-surface-secondary/60 hover:bg-primary hover:text-white border border-border/40 flex items-center justify-center text-muted-foreground transition-all duration-200"
                aria-label="Facebook"
              >
                <FaFacebook className="h-4 w-4" />
              </a>
              <a
                href={siteConfig.contact.instagram}
                target="_blank"
                rel="noreferrer"
                className="h-10 w-10 rounded-xl bg-surface-secondary/60 hover:bg-primary hover:text-white border border-border/40 flex items-center justify-center text-muted-foreground transition-all duration-200"
                aria-label="Instagram"
              >
                <FaInstagram className="h-4 w-4" />
              </a>
              <a
                href={`https://wa.me/${siteConfig.contact.whatsapp.replace(/\+/g, "")}`}
                target="_blank"
                rel="noreferrer"
                className="h-10 w-10 rounded-xl bg-surface-secondary/60 hover:bg-primary hover:text-white border border-border/40 flex items-center justify-center text-muted-foreground transition-all duration-200"
                aria-label="WhatsApp"
              >
                <FaWhatsapp className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="space-y-4">
            <h4 className="font-heading font-semibold text-sm text-foreground tracking-wide">
              استكشف الاستديو
            </h4>
            <ul className="space-y-2.5 text-sm text-muted-foreground">
              <li>
                <Link href="/" className="hover:text-primary transition-colors">
                  الرئيسية
                </Link>
              </li>
              <li>
                <Link href="/guide" className="hover:text-primary transition-colors text-accent font-semibold flex items-center gap-1.5">
                  <span>دليل المبتدئين</span>
                  <span className="text-[10px] px-1.5 py-0.5 rounded bg-accent/20 text-accent font-bold">ابدأ هنا</span>
                </Link>
              </li>
              <li>
                <Link href="/quran" className="hover:text-primary transition-colors text-primary font-semibold">
                  المصحف الشريف
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-primary transition-colors">
                  من نحن
                </Link>
              </li>
              <li>
                <Link href="/portfolio" className="hover:text-primary transition-colors">
                  معرض الأعمال
                </Link>
              </li>
              <li>
                <Link href="/packages" className="hover:text-primary transition-colors">
                  الباقات والأسعار
                </Link>
              </li>
              <li>
                <Link href="/study-with-me" className="hover:text-primary transition-colors">
                  جلسات مع القرآن
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Services */}
          <div className="space-y-4">
            <h4 className="font-heading font-semibold text-sm text-foreground tracking-wide">
              خدماتنا المتخصصة
            </h4>
            <ul className="space-y-2.5 text-sm text-muted-foreground">
              {siteConfig.services.slice(0, 4).map((service) => (
                <li key={service.id}>
                  <Link href={`/services#${service.id}`} className="hover:text-primary transition-colors">
                    {service.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/services" className="text-primary font-medium hover:underline inline-flex items-center gap-1">
                  جميع الخدمات
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact & Help */}
          <div className="space-y-4">
            <h4 className="font-heading font-semibold text-sm text-foreground tracking-wide">
              التواصل والاستفسار
            </h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li>
                <a
                  href={`https://wa.me/${siteConfig.contact.whatsapp.replace(/\+/g, "")}`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 hover:text-primary transition-colors"
                >
                  <Phone className="h-4 w-4 text-primary shrink-0" />
                  <span dir="ltr">{siteConfig.contact.whatsapp}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="flex items-center gap-2 hover:text-primary transition-colors"
                >
                  <Mail className="h-4 w-4 text-primary shrink-0" />
                  <span>{siteConfig.contact.email}</span>
                </a>
              </li>
              <li>
                <Link href="/faq" className="hover:text-primary transition-colors block">
                  الأسئلة الشائعة
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-primary font-medium text-primary hover:underline block">
                  طلب عرض سعر مخصص
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar: Copyright & Terms */}
        <div className="border-t border-border/60 mt-16 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
          <p>
            &copy; 2026 {siteConfig.name}. جميع الحقوق محفوظة. الجودة في خدمة كتاب الله.
          </p>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="hover:text-foreground transition-colors">
              سياسة الخصوصية
            </Link>
            <span className="text-border">•</span>
            <Link href="/terms" className="hover:text-foreground transition-colors">
              شروط الخدمة
            </Link>
            <span className="text-border">•</span>
            <Link href="/admin/login" className="hover:text-primary transition-colors inline-flex items-center gap-1 text-[11px] text-muted-foreground/60 hover:text-muted-foreground">
              <Lock className="w-3 h-3" />
              <span>دخول الإدارة</span>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
