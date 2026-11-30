"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Moon, Sun, User, ShieldCheck } from "lucide-react";
import { useTheme } from "next-themes";
import { FaWhatsapp } from "react-icons/fa";

import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

// Refined Islamic Geometric Luxury Studio Emblem
function StudioLogoIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("w-10 h-10 shrink-0 transition-transform duration-300 group-hover:scale-105", className)}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#D4AF62" />
          <stop offset="50%" stopColor="#F5E8C7" />
          <stop offset="100%" stopColor="#B88E3E" />
        </linearGradient>
        <linearGradient id="emeraldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#064E3B" />
          <stop offset="100%" stopColor="#1C8062" />
        </linearGradient>
      </defs>

      {/* Outer 8-pointed Rub El Hizb Star Geometry */}
      <rect
        x="8"
        y="8"
        width="24"
        height="24"
        rx="3"
        stroke="url(#goldGrad)"
        strokeWidth="1.2"
        fill="none"
      />
      <rect
        x="8"
        y="8"
        width="24"
        height="24"
        rx="3"
        transform="rotate(45 20 20)"
        stroke="url(#goldGrad)"
        strokeWidth="1.2"
        fill="none"
      />

      {/* Inner Emerald Sacred Focal Disk */}
      <circle cx="20" cy="20" r="9.5" fill="url(#emeraldGrad)" />
      <circle cx="20" cy="20" r="9.5" stroke="#D4AF62" strokeWidth="0.8" strokeOpacity="0.5" />

      {/* Acoustic Frequency Bars in Metallic Gold */}
      <path
        d="M14 20V20.01M17 16.5V23.5M20 14V26M23 16.5V23.5M26 20V20.01"
        stroke="#F5E8C7"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Tiny Gold Center Pearl */}
      <circle cx="20" cy="20" r="1.4" fill="#D4AF62" />
    </svg>
  );
}

// Subscribe helper for client hydration check without cascading renders
const emptySubscribe = () => () => {};

export function Header() {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const [prevPathname, setPrevPathname] = React.useState(pathname);
  const { resolvedTheme, setTheme } = useTheme();

  // Idiomatic client mount check without setState in useEffect
  const mounted = React.useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  // Close mobile menu when pathname changes during render
  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    setIsMenuOpen(false);
  }

  const isDark = mounted && resolvedTheme === "dark";

  const [authUser, setAuthUser] = React.useState<{ name: string; role: string } | null>(null);

  React.useEffect(() => {
    fetch("/api/auth/me")
      .then((r) => r.json())
      .then((d) => {
        if (d.authenticated && d.user) {
          setAuthUser(d.user);
        } else {
          setAuthUser(null);
        }
      })
      .catch(() => setAuthUser(null));
  }, [pathname]);

  const toggleTheme = () => {
    setTheme(isDark ? "light" : "dark");
  };

  return (
    <header className="sticky top-0 z-50 w-full glass-nav transition-colors duration-200">
      <div className="container mx-auto px-4 md:px-8 h-20 flex items-center justify-between gap-4">
        {/* Brand & Logo */}
        <Link
          href="/"
          className="group flex items-center gap-3 select-none outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-xl"
        >
          <StudioLogoIcon />
          <div className="flex flex-col">
            <span className="font-heading font-extrabold text-lg md:text-xl text-foreground tracking-tight leading-none group-hover:text-accent transition-colors">
              استديو مَجْد
            </span>
            <span className="text-[10px] font-semibold text-accent tracking-widest uppercase mt-0.5 font-sans">
              Luxury Quran Audio
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-1 xl:gap-2 bg-surface-secondary/40 dark:bg-surface-secondary/30 p-1.5 rounded-2xl border border-border/40 backdrop-blur-md">
          {siteConfig.mainNav.map((item) => {
            const isActive = pathname === item.href;
            const isGuide = item.href === "/guide";
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "relative px-3.5 py-2 rounded-xl text-sm font-medium transition-all duration-200 select-none flex items-center gap-1.5",
                  isActive
                    ? "text-primary font-semibold bg-surface shadow-xs dark:bg-surface-elevated"
                    : "text-muted-foreground hover:text-foreground hover:bg-surface/50"
                )}
              >
                <span>{item.title}</span>
                {isGuide && (
                  <span className="text-[10px] font-bold px-1.5 py-0.2 rounded-full bg-accent/20 text-accent border border-accent/30 leading-tight">
                    ابدأ هنا
                  </span>
                )}
                {isActive && (
                  <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-accent" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Action Controls & Theme Toggle */}
        <div className="flex items-center gap-2">
          {/* Theme Toggle */}
          {mounted ? (
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleTheme}
              aria-label={isDark ? "التبديل إلى الوضع الفاتح" : "التبديل إلى الوضع الداكن"}
              className="rounded-xl h-10 w-10 text-muted-foreground hover:text-foreground hover:bg-surface-secondary/70 transition-colors"
            >
              {isDark ? (
                <Sun className="h-5 w-5 text-accent transition-transform duration-300 rotate-0 hover:rotate-45" />
              ) : (
                <Moon className="h-5 w-5 text-primary transition-transform duration-300 rotate-0 hover:-rotate-12" />
              )}
            </Button>
          ) : (
            <div className="h-10 w-10 rounded-xl" aria-hidden="true" />
          )}

          {/* User Auth Link (Desktop) */}
          {authUser ? (
            authUser.role === "admin" ? (
              <Button asChild variant="outline" size="sm" className="hidden sm:flex gap-1.5 text-xs rounded-xl border-accent/40 text-accent font-semibold">
                <Link href="/admin">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  <span>المدير</span>
                </Link>
              </Button>
            ) : (
              <Button asChild variant="outline" size="sm" className="hidden sm:flex gap-1.5 text-xs rounded-xl border-primary/40 text-primary font-semibold">
                <Link href="/my-account">
                  <User className="h-3.5 w-3.5" />
                  <span>{authUser.name.split(" ")[0]}</span>
                </Link>
              </Button>
            )
          ) : (
            <Button asChild variant="ghost" size="sm" className="hidden sm:flex gap-1.5 text-xs rounded-xl text-muted-foreground hover:text-foreground">
              <Link href="/login">
                <User className="h-3.5 w-3.5" />
                <span>دخول / حساب</span>
              </Link>
            </Button>
          )}

          {/* WhatsApp CTA (Desktop) */}
          <div className="hidden sm:flex">
            <Button asChild size="default" className="gap-2 font-medium">
              <a
                href={`https://wa.me/${siteConfig.contact.whatsapp.replace(/\+/g, "")}`}
                target="_blank"
                rel="noreferrer"
              >
                <FaWhatsapp className="h-4 w-4 text-emerald-300" />
                <span>تواصل معنا</span>
              </a>
            </Button>
          </div>

          {/* Mobile Menu Trigger */}
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden rounded-xl h-10 w-10 text-foreground"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label={isMenuOpen ? "إغلاق القائمة" : "فتح القائمة الرئيسية"}
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </div>

      {/* Mobile Glass Navigation Drawer */}
      {isMenuOpen && (
        <div className="lg:hidden border-b border-border/80 glass-nav animate-in fade-in slide-in-from-top-3 duration-200">
          <div className="container mx-auto px-4 py-6 flex flex-col gap-3">
            <nav className="flex flex-col gap-1">
              {siteConfig.mainNav.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "flex items-center justify-between px-4 py-3 rounded-xl text-base font-medium transition-colors",
                      isActive
                        ? "text-primary bg-primary/10 font-bold"
                        : "text-muted-foreground hover:text-foreground hover:bg-surface-secondary/50"
                    )}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <span>{item.title}</span>
                    {isActive && (
                      <span className="w-2 h-2 rounded-full bg-accent" />
                    )}
                  </Link>
                );
              })}
            </nav>

            <div className="pt-4 border-t border-border/60 flex flex-col gap-3">
              {/* Mobile Auth Button */}
              {authUser ? (
                <Button asChild variant="outline" className="w-full gap-2 justify-center rounded-xl font-bold h-11 border-primary/30">
                  <Link href={authUser.role === "admin" ? "/admin" : "/my-account"} onClick={() => setIsMenuOpen(false)}>
                    {authUser.role === "admin" ? <ShieldCheck className="h-4 w-4 text-accent" /> : <User className="h-4 w-4 text-primary" />}
                    <span>{authUser.role === "admin" ? "لوحة تحكم المدير" : `حسابي (${authUser.name})`}</span>
                  </Link>
                </Button>
              ) : (
                <Button asChild variant="outline" className="w-full gap-2 justify-center rounded-xl font-bold h-11 border-border">
                  <Link href="/login" onClick={() => setIsMenuOpen(false)}>
                    <User className="h-4 w-4 text-primary" />
                    <span>تسجيل الدخول / حساب جديد</span>
                  </Link>
                </Button>
              )}

              <Button asChild className="w-full gap-2 h-12 text-base">
                <a
                  href={`https://wa.me/${siteConfig.contact.whatsapp.replace(/\+/g, "")}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  <FaWhatsapp className="h-5 w-5 text-emerald-300" />
                  <span>تواصل عبر واتساب</span>
                </a>
              </Button>
              <div className="flex items-center justify-between px-2 text-xs text-muted-foreground">
                <span>المظهر الحالي</span>
                <span className="font-semibold text-foreground">
                  {isDark ? "الوضع الداكن" : "الوضع الفاتح"}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
