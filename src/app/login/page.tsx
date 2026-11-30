"use client";

import * as React from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { 
  User, Lock, Eye, EyeOff, ShieldCheck, ArrowRight, AlertCircle, 
  Sparkles, Mail, Phone, CheckCircle2, UserPlus, LogIn
} from "lucide-react";

function AuthForm() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const initialRole = searchParams.get("role") === "admin" ? "admin" : "user";
  const initialAction = searchParams.get("action") === "signup" ? "signup" : "signin";

  // Mode: "user" (customer) vs "admin" (studio manager)
  const [roleMode, setRoleMode] = React.useState<"user" | "admin">(initialRole);
  // Sub-mode for user: "signin" vs "signup"
  const [authAction, setAuthAction] = React.useState<"signin" | "signup">(initialAction);

  // Form states
  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState(initialRole === "admin" ? "Khelad@attia" : "");
  const [password, setPassword] = React.useState("");
  const [phone, setPhone] = React.useState("");
  const [showPassword, setShowPassword] = React.useState(false);

  const [loading, setLoading] = React.useState(false);
  const [errorMessage, setErrorMessage] = React.useState<string | null>(null);
  const [successMessage, setSuccessMessage] = React.useState<string | null>(null);

  // When switching role tab, update default email and clear fields
  const handleRoleSwitch = (newRole: "user" | "admin") => {
    setRoleMode(newRole);
    setErrorMessage(null);
    setSuccessMessage(null);
    if (newRole === "admin") {
      setEmail("Khelad@attia");
      setPassword("");
    } else {
      setEmail("");
      setPassword("");
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setSuccessMessage(null);
    setLoading(true);

    try {
      const redirectParam = searchParams.get("redirect");

      // 1. ADMIN LOGIN
      if (roleMode === "admin") {
        const res = await fetch("/api/auth/login", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, password }),
        });
        const data = await res.json();
        if (!res.ok || !data.success) {
          setErrorMessage(data.error || "اسم المستخدم أو كلمة المرور غير صحيحة.");
          setLoading(false);
          return;
        }

        setSuccessMessage("تم تسجيل الدخول كمدير للاستديو بنجاح! جاري التوجيه...");
        setTimeout(() => {
          router.push(redirectParam || "/admin");
          router.refresh();
        }, 500);
        return;
      }

      // 2. CUSTOMER SIGN UP
      if (authAction === "signup") {
        const res = await fetch("/api/auth/register", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name, email, password, phone }),
        });
        const data = await res.json();
        if (!res.ok || !data.success) {
          setErrorMessage(data.error || "حدث خطأ أثناء إنشاء الحساب.");
          setLoading(false);
          return;
        }

        setSuccessMessage("تم إنشاء حسابك بنجاح! جاري التوجيه إلى حسابك...");
        setTimeout(() => {
          router.push(redirectParam || "/my-account");
          router.refresh();
        }, 600);
        return;
      }

      // 3. CUSTOMER SIGN IN
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        setErrorMessage(data.error || "البريد الإلكتروني أو كلمة المرور غير صحيحة.");
        setLoading(false);
        return;
      }

      setSuccessMessage("أهلاً بك مجدداً! جاري الدخول...");
      setTimeout(() => {
        router.push(redirectParam || (data.user?.role === "admin" ? "/admin" : "/my-account"));
        router.refresh();
      }, 500);
    } catch {
      setErrorMessage("حدث خطأ في الاتصال بالخادم، يرجى المحاولة لاحقاً.");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-5rem)] flex items-center justify-center py-12 px-4 relative overflow-hidden bg-background">
      {/* Ambient background halos */}
      <div className="ambient-glow-circle top-1/4 left-1/4 w-80 h-80 bg-primary/10" />
      <div className="ambient-glow-circle bottom-1/4 right-1/4 w-80 h-80 bg-accent/10" />

      <div className="w-full max-w-md relative z-10 space-y-6">
        
        {/* Navigation & Home link */}
        <div className="flex items-center justify-between">
          <Button asChild variant="ghost" size="sm" className="gap-2 text-xs text-muted-foreground">
            <Link href="/">
              <ArrowRight className="w-4 h-4" />
              <span>العودة للرئيسية</span>
            </Link>
          </Button>

          <span className="text-[11px] font-semibold text-primary inline-flex items-center gap-1">
            <Sparkles className="w-3 h-3" />
            استديو مجد للقرآن الكريم
          </span>
        </div>

        {/* Main Authentication Card */}
        <Card className="glass-card border-border/80 shadow-2xl overflow-hidden">
          
          <div className="h-1.5 w-full bg-gradient-to-r from-primary via-emerald-400 to-accent" />

          <CardHeader className="text-center pt-7 pb-4 space-y-3">
            
            {/* Role Segmented Switcher (Customer vs Admin) */}
            <div className="grid grid-cols-2 p-1 rounded-2xl bg-surface-secondary/70 border border-border/70 max-w-xs mx-auto">
              <button
                type="button"
                onClick={() => handleRoleSwitch("user")}
                className={`py-2 px-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
                  roleMode === "user"
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <User className="w-3.5 h-3.5" />
                <span>حساب عميل</span>
              </button>

              <button
                type="button"
                onClick={() => handleRoleSwitch("admin")}
                className={`py-2 px-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
                  roleMode === "admin"
                    ? "bg-accent text-accent-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>مدير الاستديو</span>
              </button>
            </div>

            <CardTitle className="text-2xl font-bold font-heading text-foreground pt-1">
              {roleMode === "admin"
                ? "بوابة مدير الاستديو"
                : authAction === "signup"
                ? "إنشاء حساب عميل جديد"
                : "تسجيل دخول العميل"}
            </CardTitle>

            <CardDescription className="text-xs text-muted-foreground">
              {roleMode === "admin"
                ? "الوصول الحصري لقاعدة البيانات وإدارة وسائط استديو مجد"
                : authAction === "signup"
                ? "سجّل الآن لتطلب خدمات الهندسة الصوتية ومتابعة مشاريعك"
                : "سجّل الدخول لمتابعة طلباتك ونماذج تلاواتك الخاصة"}
            </CardDescription>

            {/* Sub-toggle for Customer: Sign In vs Sign Up */}
            {roleMode === "user" && (
              <div className="flex items-center justify-center gap-4 pt-1 text-xs">
                <button
                  type="button"
                  onClick={() => {
                    setAuthAction("signin");
                    setErrorMessage(null);
                  }}
                  className={`pb-1 font-semibold border-b-2 transition-all ${
                    authAction === "signin"
                      ? "border-primary text-primary"
                      : "border-transparent text-muted-foreground hover:text-foreground"
                  }`}
                >
                  تسجيل الدخول
                </button>
                <span className="text-border">•</span>
                <button
                  type="button"
                  onClick={() => {
                    setAuthAction("signup");
                    setErrorMessage(null);
                  }}
                  className={`pb-1 font-semibold border-b-2 transition-all ${
                    authAction === "signup"
                      ? "border-primary text-primary"
                      : "border-transparent text-muted-foreground hover:text-foreground"
                  }`}
                >
                  حساب جديد
                </button>
              </div>
            )}
          </CardHeader>

          <CardContent className="px-6 pb-8 pt-2">
            
            {/* Feedback Alerts */}
            {errorMessage && (
              <div className="mb-5 p-3.5 rounded-xl bg-red-500/10 border border-red-500/30 text-red-600 dark:text-red-400 flex items-center gap-2.5 text-xs">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{errorMessage}</span>
              </div>
            )}

            {successMessage && (
              <div className="mb-5 p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 flex items-center gap-2.5 text-xs">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>{successMessage}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              
              {/* Full Name field (Only in Sign Up) */}
              {roleMode === "user" && authAction === "signup" && (
                <div className="space-y-1.5">
                  <Label className="text-xs font-semibold flex items-center gap-1.5">
                    <User className="w-3.5 h-3.5 text-primary" />
                    <span>الاسم الكريم *</span>
                  </Label>
                  <Input
                    required
                    type="text"
                    placeholder="مثال: القارئ عبدالله محمد"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    autoFocus
                  />
                </div>
              )}

              {/* Email / Username field */}
              <div className="space-y-1.5">
                <Label className="text-xs font-semibold flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5 text-primary" />
                  <span>
                    {roleMode === "admin"
                      ? "اسم مستخدم المدير *"
                      : "البريد الإلكتروني *"}
                  </span>
                </Label>
                <Input
                  required
                  type={roleMode === "admin" ? "text" : "email"}
                  placeholder={roleMode === "admin" ? "Khelad@attia" : "reader@example.com"}
                  dir="ltr"
                  className="font-mono text-xs"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  autoComplete={roleMode === "admin" ? "username" : "email"}
                />
              </div>

              {/* Phone / WhatsApp (Optional in Sign Up) */}
              {roleMode === "user" && authAction === "signup" && (
                <div className="space-y-1.5">
                  <Label className="text-xs font-semibold flex items-center gap-1.5">
                    <Phone className="w-3.5 h-3.5 text-primary" />
                    <span>رقم الواتساب (للتواصل بخصوص التسجيلات)</span>
                  </Label>
                  <Input
                    type="tel"
                    placeholder="+20 120 804 6005"
                    dir="ltr"
                    className="font-mono text-xs"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                  />
                </div>
              )}

              {/* Password field */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <Label className="text-xs font-semibold flex items-center gap-1.5">
                    <Lock className="w-3.5 h-3.5 text-primary" />
                    <span>كلمة المرور *</span>
                  </Label>
                  {roleMode === "user" && authAction === "signin" && (
                    <span className="text-[10px] text-muted-foreground hover:text-primary cursor-pointer">
                      نسيت كلمة المرور؟
                    </span>
                  )}
                </div>
                <div className="relative">
                  <Input
                    required
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••••••"
                    dir="ltr"
                    className="font-mono text-xs pr-10"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    autoComplete="current-password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground p-1"
                    title={showPassword ? "إخفاء كلمة المرور" : "إظهار كلمة المرور"}
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Submit Button */}
              <Button
                type="submit"
                disabled={loading}
                className="w-full gap-2 mt-2 shadow-md"
              >
                {roleMode === "admin" ? (
                  <>
                    <ShieldCheck className="w-4 h-4" />
                    <span>{loading ? "جاري التحقق..." : "دخول كمدير إلى قاعدة البيانات"}</span>
                  </>
                ) : authAction === "signup" ? (
                  <>
                    <UserPlus className="w-4 h-4" />
                    <span>{loading ? "جاري إنشاء الحساب..." : "إنشاء حساب عميل جديد"}</span>
                  </>
                ) : (
                  <>
                    <LogIn className="w-4 h-4" />
                    <span>{loading ? "جاري تسجيل الدخول..." : "تسجيل دخول العميل"}</span>
                  </>
                )}
              </Button>
            </form>

            {/* Admin Helper Box */}
            {roleMode === "admin" && (
              <div className="mt-6 pt-4 border-t border-border/60 bg-accent/5 rounded-xl p-3 text-center space-y-1 border border-accent/20">
                <span className="text-[11px] font-semibold text-foreground block">
                  بيانات دخول المدير الحصرية:
                </span>
                <p className="text-[11px] font-mono text-muted-foreground" dir="ltr">
                  User: <strong className="text-primary font-bold">Khelad@attia</strong> / Pass: <strong className="text-primary font-bold">123456</strong>
                </p>
              </div>
            )}

            {/* Customer Demo Quick Login Box */}
            {roleMode === "user" && authAction === "signin" && (
              <div className="mt-6 pt-4 border-t border-border/60 text-center">
                <button
                  type="button"
                  onClick={() => {
                    setEmail("reader@example.com");
                    setPassword("123456");
                  }}
                  className="text-[11px] text-muted-foreground hover:text-primary transition-colors inline-flex items-center gap-1"
                >
                  <Sparkles className="w-3 h-3 text-accent" />
                  <span>تجربة الدخول بحساب عميل تجريبي (reader@example.com)</span>
                </button>
              </div>
            )}

          </CardContent>
        </Card>

      </div>
    </div>
  );
}

export default function UnifiedAuthPage() {
  return (
    <React.Suspense
      fallback={
        <div className="min-h-[60vh] flex items-center justify-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
        </div>
      }
    >
      <AuthForm />
    </React.Suspense>
  );
}
