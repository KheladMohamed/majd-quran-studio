"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { 
  Film, Mic, Image as ImageIcon, Sparkles, Plus, Trash2, 
  FileText, RefreshCw, CheckCircle2, AlertCircle, Play, 
  Layers, Palette, Eye, ArrowUpRight, KeyRound, LogOut, ShieldCheck,
  Users, Activity, Bell, UploadCloud
} from "lucide-react";
import { MediaItem, IconItem, PortfolioItem } from "@/lib/db/types";
import { StudioVideoModal, computeThumbnail } from "@/components/StudioVideoPlayer";

export default function AdminDashboardPage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = React.useState<"overview" | "videos" | "sounds" | "wallpapers" | "icons" | "portfolio" | "customers" | "recordings" | "upload-final" | "activity">("overview");
  
  // Auth state
  const [currentUser, setCurrentUser] = React.useState<string>("admin");
  const [showPasswordModal, setShowPasswordModal] = React.useState(false);
  const [previewVideo, setPreviewVideo] = React.useState<MediaItem | null>(null);
  const [passwordChangeData, setPasswordChangeData] = React.useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [passwordChangeLoading, setPasswordChangeLoading] = React.useState(false);

  // Data state
  const [media, setMedia] = React.useState<MediaItem[]>([]);
  const [icons, setIcons] = React.useState<IconItem[]>([]);
  const [portfolio, setPortfolio] = React.useState<PortfolioItem[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [actionMessage, setActionMessage] = React.useState<{ text: string; type: "success" | "error" } | null>(null);

  // Forms state
  const [videoForm, setVideoForm] = React.useState({
    title: "",
    url: "",
    embedUrl: "",
    coverImage: "",
    category: "video",
    reciter: "",
    surah: "",
    duration: "03:00",
    description: "",
    isFeatured: true,
  });

  const [soundForm, setSoundForm] = React.useState({
    title: "",
    url: "",
    reciter: "",
    surah: "",
    category: "audio",
    duration: "60",
    description: "",
    rawUrl: "",
    isFeatured: true,
  });

  const [wallpaperForm, setWallpaperForm] = React.useState({
    title: "",
    url: "",
    category: "ambient",
    description: "",
    isFeatured: true,
  });

  const [iconForm, setIconForm] = React.useState({
    name: "",
    label: "",
    category: "services",
    svgCode: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v20M2 12h20"/></svg>`,
  });

  const [portfolioForm, setPortfolioForm] = React.useState({
    title: "",
    category: "video" as "video" | "audio" | "reels" | "khatma",
    type: "فيديو قرآني 4K",
    desc: "",
    duration: "03:30",
    tags: "مكس وماستر, جودة 4K",
    mediaUrl: "",
  });

  // Fetch initial data
  React.useEffect(() => {
    let ignore = false;
    Promise.all([
      fetch("/api/media").then((r) => r.json()),
      fetch("/api/icons").then((r) => r.json()),
      fetch("/api/portfolio").then((r) => r.json()),
      fetch("/api/auth/me").then((r) => r.json()),
    ])
      .then(([mediaRes, iconsRes, portRes, authRes]) => {
        if (!ignore) {
          if (mediaRes.success) setMedia(mediaRes.data);
          if (iconsRes.success) setIcons(iconsRes.data);
          if (portRes.success) setPortfolio(portRes.data);
          if (authRes.authenticated && authRes.username) setCurrentUser(authRes.username);
          setLoading(false);
        }
      })
      .catch(() => {
        if (!ignore) {
          setActionMessage({ text: "تعذر تحميل البيانات، يرجى المحاولة ثانية.", type: "error" });
          setLoading(false);
        }
      });

    return () => {
      ignore = true;
    };
  }, []);

  const handleLogout = async () => {
    if (!confirm("هل ترغب في تسجيل الخروج من لوحة الإدارة؟")) return;
    try {
      await fetch("/api/auth/logout", { method: "POST" });
      router.push("/admin/login");
      router.refresh();
    } catch {
      router.push("/admin/login");
      router.refresh();
    }
  };

  const handleChangePasswordSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (passwordChangeData.newPassword !== passwordChangeData.confirmPassword) {
      notify("كلمة المرور الجديدة وتأكيدها غير متطابقين.", "error");
      return;
    }
    setPasswordChangeLoading(true);
    try {
      const res = await fetch("/api/auth/change-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          currentPassword: passwordChangeData.currentPassword,
          newPassword: passwordChangeData.newPassword,
        }),
      });
      const data = await res.json();
      if (data.success) {
        notify("تم تغيير كلمة المرور بنجاح! احتفظ بكلمة المرور الجديدة.");
        setShowPasswordModal(false);
        setPasswordChangeData({ currentPassword: "", newPassword: "", confirmPassword: "" });
      } else {
        notify(data.error || "فشل تغيير كلمة المرور.", "error");
      }
    } catch {
      notify("حدث خطأ أثناء تغيير كلمة المرور.", "error");
    } finally {
      setPasswordChangeLoading(false);
    }
  };

  const handleRefresh = async () => {
    setLoading(true);
    try {
      const [mediaRes, iconsRes, portRes] = await Promise.all([
        fetch("/api/media").then((r) => r.json()),
        fetch("/api/icons").then((r) => r.json()),
        fetch("/api/portfolio").then((r) => r.json()),
      ]);

      if (mediaRes.success) setMedia(mediaRes.data);
      if (iconsRes.success) setIcons(iconsRes.data);
      if (portRes.success) setPortfolio(portRes.data);
    } catch {
      setActionMessage({ text: "تعذر تحميل البيانات، يرجى المحاولة ثانية.", type: "error" });
    } finally {
      setLoading(false);
    }
  };

  // Flash message helper
  const notify = (text: string, type: "success" | "error" = "success") => {
    setActionMessage({ text, type });
    setTimeout(() => setActionMessage(null), 4000);
  };

  // Delete handlers
  const handleDeleteMedia = async (id: string, title: string) => {
    if (!confirm(`هل أنت متأكد من حذف: "${title}"؟`)) return;
    try {
      const res = await fetch(`/api/media/${id}`, { method: "DELETE" });
      const data = await res.json();
      if (data.success) {
        setMedia((prev) => prev.filter((m) => m.id !== id));
        notify(`تم حذف "${title}" بنجاح.`);
      }
    } catch {
      notify("حدث خطأ أثناء الحذف.", "error");
    }
  };

  const handleDeleteIcon = async (id: string, name: string) => {
    if (!confirm(`هل أنت متأكد من حذف الأيقونة: "${name}"؟`)) return;
    try {
      const res = await fetch(`/api/icons/${id}`, { method: "DELETE" });
      const data = await res.json();
      if (data.success) {
        setIcons((prev) => prev.filter((i) => i.id !== id));
        notify(`تم حذف الأيقونة "${name}" بنجاح.`);
      }
    } catch {
      notify("حدث خطأ أثناء حذف الأيقونة.", "error");
    }
  };

  const handleDeletePortfolio = async (id: string, title: string) => {
    if (!confirm(`هل أنت متأكد من حذف العمل: "${title}"؟`)) return;
    try {
      const res = await fetch(`/api/portfolio/${id}`, { method: "DELETE" });
      const data = await res.json();
      if (data.success) {
        setPortfolio((prev) => prev.filter((p) => p.id !== id));
        notify(`تم حذف "${title}" بنجاح.`);
      }
    } catch {
      notify("حدث خطأ أثناء الحذف.", "error");
    }
  };

  // Add handlers
  const handleAddVideo = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!videoForm.title || !videoForm.url) return;
    try {
      const res = await fetch("/api/media", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "video",
          ...videoForm,
        }),
      });
      const data = await res.json();
      if (data.success) {
        setMedia((prev) => [data.data, ...prev]);
        notify("تمت إضافة الفيديو بنجاح إلى قاعدة البيانات!");
        setVideoForm({
          title: "",
          url: "",
          embedUrl: "",
          coverImage: "",
          category: "video",
          reciter: "",
          surah: "",
          duration: "03:00",
          description: "",
          isFeatured: true,
        });
      }
    } catch {
      notify("فشل إضافة الفيديو.", "error");
    }
  };

  const handleAddSound = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!soundForm.title || !soundForm.url) return;
    try {
      const res = await fetch("/api/media", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "sound",
          ...soundForm,
        }),
      });
      const data = await res.json();
      if (data.success) {
        setMedia((prev) => [data.data, ...prev]);
        notify("تمت إضافة المقطع الصوتي بنجاح إلى قاعدة البيانات!");
        setSoundForm({
          title: "",
          url: "",
          reciter: "",
          surah: "",
          category: "audio",
          duration: "60",
          description: "",
          rawUrl: "",
          isFeatured: true,
        });
      }
    } catch {
      notify("فشل إضافة المقطع الصوتي.", "error");
    }
  };

  const handleAddWallpaper = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!wallpaperForm.title || !wallpaperForm.url) return;
    try {
      const res = await fetch("/api/media", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "wallpaper",
          ...wallpaperForm,
        }),
      });
      const data = await res.json();
      if (data.success) {
        setMedia((prev) => [data.data, ...prev]);
        notify("تمت إضافة الخلفية بنجاح إلى قاعدة البيانات!");
        setWallpaperForm({
          title: "",
          url: "",
          category: "ambient",
          description: "",
          isFeatured: true,
        });
      }
    } catch {
      notify("فشل إضافة الخلفية.", "error");
    }
  };

  const handleAddIcon = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!iconForm.name || !iconForm.label || !iconForm.svgCode) return;
    try {
      const res = await fetch("/api/icons", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(iconForm),
      });
      const data = await res.json();
      if (data.success) {
        setIcons((prev) => [...prev, data.data]);
        notify("تمت إضافة أيقونة SVG بنجاح إلى قاعدة البيانات!");
        setIconForm({
          name: "",
          label: "",
          category: "services",
          svgCode: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/></svg>`,
        });
      }
    } catch {
      notify("فشل إضافة الأيقونة.", "error");
    }
  };

  const handleAddPortfolio = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!portfolioForm.title || !portfolioForm.desc) return;
    try {
      const res = await fetch("/api/portfolio", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...portfolioForm,
          tags: portfolioForm.tags.split(",").map((t) => t.trim()).filter(Boolean),
        }),
      });
      const data = await res.json();
      if (data.success) {
        setPortfolio((prev) => [...prev, data.data]);
        notify("تمت إضافة العمل بنجاح إلى المعرض!");
        setPortfolioForm({
          title: "",
          category: "video",
          type: "فيديو قرآني 4K",
          desc: "",
          duration: "03:30",
          tags: "مكس وماستر, جودة 4K",
          mediaUrl: "",
        });
      }
    } catch {
      notify("فشل إضافة العمل.", "error");
    }
  };

  const videosList = media.filter((m) => m.type === "video");
  const soundsList = media.filter((m) => m.type === "sound");
  const wallpapersList = media.filter((m) => m.type === "wallpaper");

  return (
    <div className="container mx-auto px-4 md:px-8 py-10 md:py-16">
      
      {/* Top Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-border/70 mb-10">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold mb-3 border border-primary/20">
            <Sparkles className="w-3.5 h-3.5" />
            <span>لوحة إدارة قاعدة البيانات المهنية • Studio Admin</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold font-heading text-foreground">
            إدارة محتوى ووسائط استديو مجد
          </h1>
          <p className="text-sm md:text-base text-muted-foreground mt-2">
            تحكم كامل وسهل في الفيديوهات، الملفات الصوتية، خلفيات الشاشة، وأيقونات الـ SVG بكل احترافية.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-surface-secondary/70 border border-border text-xs font-semibold text-foreground">
            <ShieldCheck className="w-4 h-4 text-primary" />
            <span>المدير: <strong className="text-primary">{currentUser}</strong></span>
          </div>

          <Button asChild variant="outline" size="sm" className="gap-2 text-xs">
            <Link href="/admin/guide">
              <FileText className="w-3.5 h-3.5 text-primary" />
              <span>دليل الـ Flowchart (PDF)</span>
            </Link>
          </Button>

          <Button 
            onClick={() => setShowPasswordModal(true)} 
            variant="outline" 
            size="sm" 
            className="gap-2 text-xs"
            title="تغيير كلمة المرور"
          >
            <KeyRound className="w-3.5 h-3.5" />
            <span>كلمة المرور</span>
          </Button>

          <Button asChild variant="outline" size="sm" className="gap-2 text-xs border-emerald-500/40 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-500/10" title="معاينة الموقع كعميل بدون لوحة التحكم">
            <Link href="/" target="_blank">
              <Eye className="w-3.5 h-3.5" />
              <span>معاينة كعميل (Viewer Mode)</span>
            </Link>
          </Button>

          <Button 
            onClick={handleRefresh} 
            disabled={loading} 
            variant="outline" 
            size="icon" 
            className="h-8 w-8"
            title="تحديث البيانات"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} />
          </Button>

          <Button 
            onClick={handleLogout} 
            variant="ghost" 
            size="sm" 
            className="gap-2 text-xs text-red-500 hover:text-red-600 hover:bg-red-500/10"
            title="تسجيل الخروج"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>خروج</span>
          </Button>
        </div>
      </div>

      {/* Action Notification */}
      {actionMessage && (
        <div
          className={`mb-8 p-4 rounded-xl flex items-center gap-3 border ${
            actionMessage.type === "success"
              ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-600 dark:text-emerald-400"
              : "bg-red-500/10 border-red-500/30 text-red-600 dark:text-red-400"
          }`}
        >
          {actionMessage.type === "success" ? (
            <CheckCircle2 className="w-5 h-5 shrink-0" />
          ) : (
            <AlertCircle className="w-5 h-5 shrink-0" />
          )}
          <span className="text-sm font-medium">{actionMessage.text}</span>
        </div>
      )}

      {/* Navigation Tabs */}
      <div className="flex flex-wrap items-center gap-2 mb-10 pb-2 border-b border-border/50">
        {[
          { id: "overview", label: "نظرة عامة", icon: Layers, badge: null },
          { id: "customers", label: "العملاء", icon: Users, badge: null },
          { id: "recordings", label: "طلبات التسجيل", icon: Mic, badge: null },
          { id: "upload-final", label: "رفع الملفات النهائية", icon: UploadCloud, badge: null },
          { id: "activity", label: "سجلات النشاط", icon: Activity, badge: null },
          { id: "videos", label: "الفيديوهات والريلز", icon: Film, badge: videosList.length },
          { id: "sounds", label: "الصوتيات والمؤثرات", icon: Mic, badge: soundsList.length },
          { id: "wallpapers", label: "خلفيات الشاشة", icon: ImageIcon, badge: wallpapersList.length },
          { id: "icons", label: "أيقونات SVG", icon: Palette, badge: icons.length },
          { id: "portfolio", label: "معرض الأعمال", icon: Sparkles, badge: portfolio.length },
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as typeof activeTab)}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs md:text-sm font-semibold transition-all duration-200 border ${
                isActive
                  ? "bg-primary text-primary-foreground border-primary shadow-sm"
                  : "bg-surface-secondary/40 text-muted-foreground border-border/70 hover:bg-surface-secondary hover:text-foreground"
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
              {tab.badge !== null && (
                <span
                  className={`text-[11px] px-1.5 py-0.5 rounded-full font-bold ${
                    isActive
                      ? "bg-white/20 text-white"
                      : "bg-border text-muted-foreground"
                  }`}
                >
                  {tab.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* TAB 1: OVERVIEW */}
      {activeTab === "overview" && (
        <div className="space-y-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <Card className="glass-card border-border/70">
              <CardHeader className="pb-2">
                <CardDescription className="text-xs">إجمالي الفيديوهات</CardDescription>
                <CardTitle className="text-3xl font-bold flex items-center justify-between">
                  <span>{videosList.length}</span>
                  <Film className="w-7 h-7 text-primary/60" />
                </CardTitle>
              </CardHeader>
              <CardContent>
                <button 
                  onClick={() => setActiveTab("videos")}
                  className="text-xs text-primary font-semibold hover:underline inline-flex items-center gap-1"
                >
                  <span>إدارة الفيديوهات</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </CardContent>
            </Card>

            <Card className="glass-card border-border/70">
              <CardHeader className="pb-2">
                <CardDescription className="text-xs">المقاطع الصوتية</CardDescription>
                <CardTitle className="text-3xl font-bold flex items-center justify-between">
                  <span>{soundsList.length}</span>
                  <Mic className="w-7 h-7 text-accent/80" />
                </CardTitle>
              </CardHeader>
              <CardContent>
                <button 
                  onClick={() => setActiveTab("sounds")}
                  className="text-xs text-primary font-semibold hover:underline inline-flex items-center gap-1"
                >
                  <span>إدارة الصوتيات</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </CardContent>
            </Card>

            <Card className="glass-card border-border/70">
              <CardHeader className="pb-2">
                <CardDescription className="text-xs">الخلفيات الهادئة</CardDescription>
                <CardTitle className="text-3xl font-bold flex items-center justify-between">
                  <span>{wallpapersList.length}</span>
                  <ImageIcon className="w-7 h-7 text-emerald-500/70" />
                </CardTitle>
              </CardHeader>
              <CardContent>
                <button 
                  onClick={() => setActiveTab("wallpapers")}
                  className="text-xs text-primary font-semibold hover:underline inline-flex items-center gap-1"
                >
                  <span>إدارة الخلفيات</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </CardContent>
            </Card>

            <Card className="glass-card border-border/70">
              <CardHeader className="pb-2">
                <CardDescription className="text-xs">أيقونات SVG المخصصة</CardDescription>
                <CardTitle className="text-3xl font-bold flex items-center justify-between">
                  <span>{icons.length}</span>
                  <Palette className="w-7 h-7 text-amber-500/70" />
                </CardTitle>
              </CardHeader>
              <CardContent>
                <button 
                  onClick={() => setActiveTab("icons")}
                  className="text-xs text-primary font-semibold hover:underline inline-flex items-center gap-1"
                >
                  <span>إدارة الأيقونات</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </CardContent>
            </Card>
          </div>

          {/* Quick Flowchart Summary banner */}
          <div className="p-6 md:p-8 rounded-2xl bg-gradient-to-br from-primary/10 via-surface to-accent/10 border border-primary/20 relative overflow-hidden">
            <div className="max-w-2xl space-y-3">
              <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-primary/20 text-primary">
                مخطط تدفق العمل • Flowchart
              </span>
              <h2 className="text-xl md:text-2xl font-bold font-heading text-foreground">
                كيف تضيف أي وسائط جديدة بنقرة واحدة؟
              </h2>
              <p className="text-sm text-muted-foreground leading-relaxed">
                قاعدة البيانات مبنية بنظام SQLite مدمج بدون أي تعقيد. كل ما عليك فعله هو الدخول إلى التبويب المناسب، إدخال الرابط والعنوان، والنقر على إضافة لتظهر التعديلات فوراً على موقعك.
              </p>
              <div className="pt-2">
                <Button asChild className="gap-2">
                  <Link href="/admin/guide">
                    <FileText className="w-4 h-4" />
                    <span>توليد وتنزيل دليل الـ PDF الكامل</span>
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: VIDEOS */}
      {activeTab === "videos" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Add Video Form */}
          <Card className="lg:col-span-1 glass-card border-border/70">
            <CardHeader>
              <CardTitle className="text-lg font-bold flex items-center gap-2">
                <Plus className="w-5 h-5 text-primary" />
                <span>إضافة فيديو جديد</span>
              </CardTitle>
              <CardDescription className="text-xs">
                يدعم روابط اليوتيوب (YouTube)، الريلز (Shorts / Reels)، أو روابط الفيديو المباشرة (MP4).
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleAddVideo} className="space-y-4">
                <div className="space-y-1.5">
                  <Label className="text-xs font-semibold">عنوان الفيديو *</Label>
                  <Input 
                    required 
                    placeholder="مثال: تلاوة خاشعة - سورة الكهف" 
                    value={videoForm.title}
                    onChange={(e) => setVideoForm({ ...videoForm, title: e.target.value })}
                  />
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <Label className="text-xs font-semibold">رابط الفيديو أو مسار الملف *</Label>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => setVideoForm({ ...videoForm, category: "video", url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ" })}
                        className="text-[10px] text-primary hover:underline"
                      >
                        +يوتيوب
                      </button>
                      <span className="text-border text-[10px]">|</span>
                      <button
                        type="button"
                        onClick={() => setVideoForm({ ...videoForm, category: "reels", url: "https://www.youtube.com/shorts/sample" })}
                        className="text-[10px] text-primary hover:underline"
                      >
                        +ريلز
                      </button>
                      <span className="text-border text-[10px]">|</span>
                      <button
                        type="button"
                        onClick={() => setVideoForm({ ...videoForm, category: "video", url: "/videos/recitation.mp4" })}
                        className="text-[10px] text-primary hover:underline"
                      >
                        +ملف محلي
                      </button>
                    </div>
                  </div>
                  <Input 
                    required 
                    type="text"
                    dir="ltr"
                    placeholder="https://youtube.com/watch?v=... أو /videos/recitation.mp4" 
                    value={videoForm.url}
                    onChange={(e) => setVideoForm({ ...videoForm, url: e.target.value })}
                  />
                  <p className="text-[10px] text-muted-foreground">
                    يدعم روابط اليوتيوب العادية، روابط Shorts العمودية، أو ملفات MP4 المباشرة في مجلد <code className="font-mono">public/videos/</code>.
                  </p>
                </div>

                <div className="space-y-1.5">
                  <Label className="text-xs font-semibold">رابط التضمين (Embed URL - اختياري)</Label>
                  <Input 
                    type="url"
                    placeholder="https://youtube.com/embed/..." 
                    value={videoForm.embedUrl}
                    onChange={(e) => setVideoForm({ ...videoForm, embedUrl: e.target.value })}
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <Label className="text-xs font-semibold">النوع</Label>
                    <select
                      className="w-full h-11 rounded-xl border border-border/80 bg-surface-secondary/40 px-3 text-xs text-foreground focus:outline-none focus:border-primary"
                      value={videoForm.category}
                      onChange={(e) => setVideoForm({ ...videoForm, category: e.target.value })}
                    >
                      <option value="video">فيديو أفقي (YouTube)</option>
                      <option value="reels">ريلز / شورتس عمودي</option>
                    </select>
                  </div>
                  <div className="space-y-1.5">
                    <Label className="text-xs font-semibold">المدة</Label>
                    <Input 
                      placeholder="03:45" 
                      value={videoForm.duration}
                      onChange={(e) => setVideoForm({ ...videoForm, duration: e.target.value })}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <Label className="text-xs font-semibold">القارئ</Label>
                    <Input 
                      placeholder="اسم القارئ" 
                      value={videoForm.reciter}
                      onChange={(e) => setVideoForm({ ...videoForm, reciter: e.target.value })}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label className="text-xs font-semibold">السورة</Label>
                    <Input 
                      placeholder="اسم السورة" 
                      value={videoForm.surah}
                      onChange={(e) => setVideoForm({ ...videoForm, surah: e.target.value })}
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <Label className="text-xs font-semibold">وصف الفيديو</Label>
                  <Textarea 
                    rows={2}
                    placeholder="وصف العمل والمونتاج..."
                    value={videoForm.description}
                    onChange={(e) => setVideoForm({ ...videoForm, description: e.target.value })}
                  />
                </div>

                <div className="space-y-1.5">
                  <Label className="text-xs font-semibold">الصورة المصغرة (Thumbnail - اختياري)</Label>
                  <Input 
                    type="text"
                    dir="ltr"
                    placeholder="رابط صورة مخصصة (تُستخرج تلقائياً لليوتيوب)" 
                    value={videoForm.coverImage}
                    onChange={(e) => setVideoForm({ ...videoForm, coverImage: e.target.value })}
                  />
                </div>

                {/* Live Thumbnail Preview Box */}
                {(() => {
                  const autoThumb = computeThumbnail(videoForm.url, videoForm.coverImage);
                  if (!autoThumb) return null;
                  return (
                    <div className="space-y-1.5 p-2.5 rounded-xl bg-surface-secondary/50 border border-border/60">
                      <div className="flex items-center justify-between text-[11px] text-muted-foreground">
                        <span>معاينة الصورة المصغرة (Thumbnail):</span>
                        <span className="text-[10px] text-emerald-500 font-semibold">مستخرجة تلقائياً ✓</span>
                      </div>
                      <div className="relative w-full h-28 rounded-lg overflow-hidden border border-border bg-black">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img 
                          src={autoThumb} 
                          alt="Thumbnail Preview" 
                          className="w-full h-full object-cover" 
                        />
                      </div>
                    </div>
                  );
                })()}

                <Button type="submit" className="w-full gap-2">
                  <Plus className="w-4 h-4" />
                  <span>حفظ الفيديو في قاعدة البيانات</span>
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Videos List */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-base font-bold text-foreground">
              قائمة الفيديوهات المسجلة ({videosList.length})
            </h3>
            {videosList.length === 0 ? (
              <div className="p-8 text-center rounded-2xl border border-dashed border-border text-muted-foreground">
                لا توجد فيديوهات مضافة بعد.
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {videosList.map((item) => {
                  const thumb = computeThumbnail(item.url, item.coverImage);
                  return (
                    <Card key={item.id} className="glass-card border-border/70 flex flex-col justify-between overflow-hidden">
                      {/* Video Thumbnail Header */}
                      <div className="relative w-full h-32 bg-slate-950 overflow-hidden">
                        {thumb ? (
                          /* eslint-disable-next-line @next/next/no-img-element */
                          <img src={thumb} alt={item.title} className="w-full h-full object-cover" />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center bg-surface-secondary">
                            <Film className="w-8 h-8 text-muted-foreground/40" />
                          </div>
                        )}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                        <span className="absolute top-2 right-2 text-[10px] px-2 py-0.5 rounded-full bg-black/70 text-white backdrop-blur-sm">
                          {item.category === "reels" ? "ريلز" : "فيديو"}
                        </span>
                        <span className="absolute bottom-2 right-2 text-[10px] font-mono text-white/90">
                          {item.duration}
                        </span>
                      </div>

                      <div className="p-4 space-y-2">
                        <h4 className="font-heading font-bold text-foreground text-sm leading-snug line-clamp-1">
                          {item.title}
                        </h4>
                        {item.description && (
                          <p className="text-xs text-muted-foreground line-clamp-2">
                            {item.description}
                          </p>
                        )}
                        {(item.reciter || item.surah) && (
                          <div className="text-[11px] text-muted-foreground">
                            {item.reciter && <span>القارئ: {item.reciter} </span>}
                            {item.surah && <span>• سورة {item.surah}</span>}
                          </div>
                        )}
                      </div>

                    <div className="p-3 bg-surface-secondary/30 border-t border-border/50 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          onClick={() => setPreviewVideo(item)}
                          className="text-xs text-primary hover:text-accent font-semibold inline-flex items-center gap-1"
                        >
                          <Play className="w-3.5 h-3.5" />
                          <span>تجربة المشغل</span>
                        </button>
                        <a
                          href={item.url}
                          target="_blank"
                          rel="noreferrer"
                          className="text-xs text-muted-foreground hover:underline"
                        >
                          رابط خارجي
                        </a>
                      </div>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleDeleteMedia(item.id, item.title)}
                        className="h-8 w-8 text-red-500 hover:text-red-600 hover:bg-red-500/10"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </Card>
                );
              })}
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 3: SOUNDS */}
      {activeTab === "sounds" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Add Sound Form */}
          <Card className="lg:col-span-1 glass-card border-border/70">
            <CardHeader>
              <CardTitle className="text-lg font-bold flex items-center gap-2">
                <Plus className="w-5 h-5 text-primary" />
                <span>إضافة مقطع صوتي جديد</span>
              </CardTitle>
              <CardDescription className="text-xs">
                يدعم ملفات الصوت المباشرة (MP3 / WAV / OGG) للاستخدام في مشغل الاستديو والمقارنات.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleAddSound} className="space-y-4">
                <div className="space-y-1.5">
                  <Label className="text-xs font-semibold">عنوان التلاوة / المقطع *</Label>
                  <Input 
                    required 
                    placeholder="مثال: سورة الرحمن - مكس وماسترينج" 
                    value={soundForm.title}
                    onChange={(e) => setSoundForm({ ...soundForm, title: e.target.value })}
                  />
                </div>

                <div className="space-y-1.5">
                  <Label className="text-xs font-semibold">رابط الملف الصوتي (MP3/WAV URL) *</Label>
                  <Input 
                    required 
                    type="url"
                    placeholder="https://example.com/audio.mp3" 
                    value={soundForm.url}
                    onChange={(e) => setSoundForm({ ...soundForm, url: e.target.value })}
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <Label className="text-xs font-semibold">القارئ</Label>
                    <Input 
                      placeholder="اسم القارئ" 
                      value={soundForm.reciter}
                      onChange={(e) => setSoundForm({ ...soundForm, reciter: e.target.value })}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label className="text-xs font-semibold">السورة</Label>
                    <Input 
                      placeholder="اسم السورة" 
                      value={soundForm.surah}
                      onChange={(e) => setSoundForm({ ...soundForm, surah: e.target.value })}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <Label className="text-xs font-semibold">المدة (بالثواني)</Label>
                    <Input 
                      placeholder="78" 
                      value={soundForm.duration}
                      onChange={(e) => setSoundForm({ ...soundForm, duration: e.target.value })}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label className="text-xs font-semibold">النوع</Label>
                    <select
                      className="w-full h-11 rounded-xl border border-border/80 bg-surface-secondary/40 px-3 text-xs text-foreground focus:outline-none focus:border-primary"
                      value={soundForm.category}
                      onChange={(e) => setSoundForm({ ...soundForm, category: e.target.value })}
                    >
                      <option value="audio">تلاوة كاملة</option>
                      <option value="reels">مقطع ريلز</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <Label className="text-xs font-semibold">رابط التسجيل الخام (قبل الهندسة - اختياري)</Label>
                  <Input 
                    type="url"
                    placeholder="https://example.com/raw.mp3" 
                    value={soundForm.rawUrl}
                    onChange={(e) => setSoundForm({ ...soundForm, rawUrl: e.target.value })}
                  />
                </div>

                <div className="space-y-1.5">
                  <Label className="text-xs font-semibold">وصف المعالجة الصوتية</Label>
                  <Textarea 
                    rows={2}
                    placeholder="مثال: ضبط الصدى، مكس كامل، وماسترينج..."
                    value={soundForm.description}
                    onChange={(e) => setSoundForm({ ...soundForm, description: e.target.value })}
                  />
                </div>

                <Button type="submit" className="w-full gap-2">
                  <Plus className="w-4 h-4" />
                  <span>حفظ المقطع الصوتي</span>
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Sounds List */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-base font-bold text-foreground">
              المقاطع الصوتية المسجلة ({soundsList.length})
            </h3>
            {soundsList.length === 0 ? (
              <div className="p-8 text-center rounded-2xl border border-dashed border-border text-muted-foreground">
                لا توجد مقاطع صوتية مضافة بعد.
              </div>
            ) : (
              <div className="space-y-3">
                {soundsList.map((item) => (
                  <Card key={item.id} className="glass-card border-border/70 p-4">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="space-y-1 flex-1">
                        <div className="flex items-center gap-2">
                          <span className="text-[11px] px-2 py-0.5 rounded-full bg-accent/10 text-accent font-semibold">
                            صوتيات
                          </span>
                          <h4 className="font-heading font-bold text-foreground text-sm">
                            {item.title}
                          </h4>
                        </div>
                        <p className="text-xs text-muted-foreground">
                          {item.reciter && `القارئ: ${item.reciter} `}
                          {item.surah && `• سورة ${item.surah}`}
                          {item.duration && ` • ${item.duration} ثانية`}
                        </p>
                        {item.description && (
                          <p className="text-xs text-muted-foreground/80 mt-1">
                            {item.description}
                          </p>
                        )}
                        {/* Audio preview player */}
                        <div className="pt-2">
                          <audio controls className="w-full h-9 rounded-lg" src={item.url}>
                            متصفحك لا يدعم تشغيل الصوت المباشر.
                          </audio>
                        </div>
                      </div>

                      <div className="flex sm:flex-col items-center justify-end gap-2 shrink-0">
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleDeleteMedia(item.id, item.title)}
                          className="h-8 w-8 text-red-500 hover:text-red-600 hover:bg-red-500/10"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 4: WALLPAPERS */}
      {activeTab === "wallpapers" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Add Wallpaper Form */}
          <Card className="lg:col-span-1 glass-card border-border/70">
            <CardHeader>
              <CardTitle className="text-lg font-bold flex items-center gap-2">
                <Plus className="w-5 h-5 text-primary" />
                <span>إضافة خلفية شاشة جديدة</span>
              </CardTitle>
              <CardDescription className="text-xs">
                تُستخدم كخلفيات هادئة لصفحة &quot;ذاكر معي&quot; أو خلفيات ترويجية لخدمات الاستديو.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleAddWallpaper} className="space-y-4">
                <div className="space-y-1.5">
                  <Label className="text-xs font-semibold">عنوان الخلفية *</Label>
                  <Input 
                    required 
                    placeholder="مثال: محراب مسجد النور - أضواء دافئة" 
                    value={wallpaperForm.title}
                    onChange={(e) => setWallpaperForm({ ...wallpaperForm, title: e.target.value })}
                  />
                </div>

                <div className="space-y-1.5">
                  <Label className="text-xs font-semibold">رابط الصورة (Image URL) *</Label>
                  <Input 
                    required 
                    type="url"
                    placeholder="https://images.unsplash.com/..." 
                    value={wallpaperForm.url}
                    onChange={(e) => setWallpaperForm({ ...wallpaperForm, url: e.target.value })}
                  />
                </div>

                <div className="space-y-1.5">
                  <Label className="text-xs font-semibold">التصنيف</Label>
                  <select
                    className="w-full h-11 rounded-xl border border-border/80 bg-surface-secondary/40 px-3 text-xs text-foreground focus:outline-none focus:border-primary"
                    value={wallpaperForm.category}
                    onChange={(e) => setWallpaperForm({ ...wallpaperForm, category: e.target.value })}
                  >
                    <option value="mosque">مساجد ومحاريب</option>
                    <option value="quran">مصحف شريف</option>
                    <option value="ambient">أجواء ليلية ونجوم</option>
                    <option value="nature">طبيعة هادئة</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <Label className="text-xs font-semibold">الوصف</Label>
                  <Textarea 
                    rows={2}
                    placeholder="وصف الخلفية..."
                    value={wallpaperForm.description}
                    onChange={(e) => setWallpaperForm({ ...wallpaperForm, description: e.target.value })}
                  />
                </div>

                {wallpaperForm.url && (
                  <div className="space-y-1.5">
                    <Label className="text-xs font-semibold text-muted-foreground">معاينة الصورة الحية</Label>
                    <div className="relative w-full h-32 rounded-xl overflow-hidden border border-border">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img 
                        src={wallpaperForm.url} 
                        alt="Preview" 
                        className="w-full h-full object-cover" 
                        onError={(e) => (e.currentTarget.style.display = "none")}
                      />
                    </div>
                  </div>
                )}

                <Button type="submit" className="w-full gap-2">
                  <Plus className="w-4 h-4" />
                  <span>حفظ الخلفية</span>
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Wallpapers List */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-base font-bold text-foreground">
              الخلفيات المسجلة ({wallpapersList.length})
            </h3>
            {wallpapersList.length === 0 ? (
              <div className="p-8 text-center rounded-2xl border border-dashed border-border text-muted-foreground">
                لا توجد خلفيات مضافة بعد.
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {wallpapersList.map((item) => (
                  <Card key={item.id} className="glass-card border-border/70 overflow-hidden flex flex-col justify-between">
                    <div className="relative w-full h-40 bg-surface-secondary">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img 
                        src={item.url} 
                        alt={item.title} 
                        className="w-full h-full object-cover"
                      />
                      <span className="absolute top-2 right-2 text-[10px] px-2 py-0.5 rounded-full bg-black/60 text-white backdrop-blur-md">
                        {item.category}
                      </span>
                    </div>

                    <div className="p-4 space-y-2">
                      <h4 className="font-heading font-bold text-foreground text-sm leading-snug">
                        {item.title}
                      </h4>
                      {item.description && (
                        <p className="text-xs text-muted-foreground line-clamp-2">
                          {item.description}
                        </p>
                      )}
                    </div>

                    <div className="p-3 bg-surface-secondary/30 border-t border-border/50 flex items-center justify-between">
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noreferrer"
                        className="text-xs text-primary hover:underline inline-flex items-center gap-1"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>عرض الحجم الكامل</span>
                      </a>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleDeleteMedia(item.id, item.title)}
                        className="h-8 w-8 text-red-500 hover:text-red-600 hover:bg-red-500/10"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 5: SVG ICONS */}
      {activeTab === "icons" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Add Icon Form */}
          <Card className="lg:col-span-1 glass-card border-border/70">
            <CardHeader>
              <CardTitle className="text-lg font-bold flex items-center gap-2">
                <Plus className="w-5 h-5 text-primary" />
                <span>إضافة أيقونة SVG جديدة</span>
              </CardTitle>
              <CardDescription className="text-xs">
                الصق كود الـ SVG المباشر لتحصل على أيقونة عالية الجودة لخدماتك وبطاقات الموقع.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleAddIcon} className="space-y-4">
                <div className="space-y-1.5">
                  <Label className="text-xs font-semibold">المعرف بالإنجليزية (Unique ID / Name) *</Label>
                  <Input 
                    required 
                    placeholder="مثال: QuranBookmark أو GoldMicrophone" 
                    value={iconForm.name}
                    onChange={(e) => setIconForm({ ...iconForm, name: e.target.value })}
                  />
                </div>

                <div className="space-y-1.5">
                  <Label className="text-xs font-semibold">الاسم بالعربية (Label) *</Label>
                  <Input 
                    required 
                    placeholder="مثال: علامة المصحف أو ميكروفون ذهبي" 
                    value={iconForm.label}
                    onChange={(e) => setIconForm({ ...iconForm, label: e.target.value })}
                  />
                </div>

                <div className="space-y-1.5">
                  <Label className="text-xs font-semibold">التصنيف</Label>
                  <select
                    className="w-full h-11 rounded-xl border border-border/80 bg-surface-secondary/40 px-3 text-xs text-foreground focus:outline-none focus:border-primary"
                    value={iconForm.category}
                    onChange={(e) => setIconForm({ ...iconForm, category: e.target.value })}
                  >
                    <option value="services">خدمات الاستديو</option>
                    <option value="ui">واجهة المستخدم</option>
                    <option value="social">وسائل التواصل</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <Label className="text-xs font-semibold">كود الـ SVG المباشر *</Label>
                  <Textarea 
                    rows={4}
                    required
                    dir="ltr"
                    className="font-mono text-xs"
                    placeholder="<svg ...>...</svg>"
                    value={iconForm.svgCode}
                    onChange={(e) => setIconForm({ ...iconForm, svgCode: e.target.value })}
                  />
                </div>

                {/* Real-time SVG preview */}
                <div className="p-4 rounded-xl border border-border/70 bg-surface-secondary/30 flex items-center justify-between">
                  <span className="text-xs font-medium text-muted-foreground">معاينة حية للأيقونة:</span>
                  <div 
                    className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center p-2 border border-primary/20"
                    dangerouslySetInnerHTML={{ __html: iconForm.svgCode }}
                  />
                </div>

                <Button type="submit" className="w-full gap-2">
                  <Plus className="w-4 h-4" />
                  <span>حفظ الأيقونة</span>
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Icons List */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-base font-bold text-foreground">
              الأيقونات المسجلة ({icons.length})
            </h3>
            {icons.length === 0 ? (
              <div className="p-8 text-center rounded-2xl border border-dashed border-border text-muted-foreground">
                لا توجد أيقونات مضافة بعد.
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                {icons.map((item) => (
                  <Card key={item.id} className="glass-card border-border/70 p-4 flex flex-col justify-between">
                    <div className="flex items-start gap-3">
                      <div 
                        className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0 p-2.5 border border-primary/20"
                        dangerouslySetInnerHTML={{ __html: item.svgCode }}
                      />
                      <div className="space-y-0.5 overflow-hidden">
                        <h4 className="font-heading font-bold text-foreground text-sm truncate">
                          {item.label}
                        </h4>
                        <p className="text-[11px] font-mono text-muted-foreground truncate" dir="ltr">
                          {item.name}
                        </p>
                        <span className="inline-block text-[10px] px-1.5 py-0.2 rounded bg-surface-secondary text-muted-foreground border border-border">
                          {item.category}
                        </span>
                      </div>
                    </div>

                    <div className="pt-4 mt-3 border-t border-border/50 flex items-center justify-between">
                      <button
                        onClick={() => {
                          navigator.clipboard.writeText(item.svgCode);
                          notify(`تم نسخ كود SVG للأيقونة "${item.name}"`);
                        }}
                        className="text-xs text-primary hover:underline"
                      >
                        نسخ كود SVG
                      </button>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleDeleteIcon(item.id, item.name)}
                        className="h-7 w-7 text-red-500 hover:text-red-600 hover:bg-red-500/10"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </Button>
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 6: PORTFOLIO */}
      {activeTab === "portfolio" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Add Portfolio Form */}
          <Card className="lg:col-span-1 glass-card border-border/70">
            <CardHeader>
              <CardTitle className="text-lg font-bold flex items-center gap-2">
                <Plus className="w-5 h-5 text-primary" />
                <span>إضافة عمل جديد للمعرض</span>
              </CardTitle>
              <CardDescription className="text-xs">
                يظهر مباشرة في صفحة &quot;أعمالنا&quot; (Portfolio) للموقع مع التصفية التلقائية.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleAddPortfolio} className="space-y-4">
                <div className="space-y-1.5">
                  <Label className="text-xs font-semibold">عنوان العمل *</Label>
                  <Input 
                    required 
                    placeholder="مثال: تلاوة سورة الرحمن - جودة 4K" 
                    value={portfolioForm.title}
                    onChange={(e) => setPortfolioForm({ ...portfolioForm, title: e.target.value })}
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <Label className="text-xs font-semibold">التصنيف</Label>
                    <select
                      className="w-full h-11 rounded-xl border border-border/80 bg-surface-secondary/40 px-3 text-xs text-foreground focus:outline-none focus:border-primary"
                      value={portfolioForm.category}
                      onChange={(e) => setPortfolioForm({ ...portfolioForm, category: e.target.value as "video" | "audio" | "reels" | "khatma" })}
                    >
                      <option value="video">مونتاج وفيديو</option>
                      <option value="audio">هندسة صوتية</option>
                      <option value="reels">ريلز وشورتس</option>
                      <option value="khatma">مشاريع ختمات</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <Label className="text-xs font-semibold">نوع العمل (شارة)</Label>
                    <Input 
                      placeholder="فيديو قرآني 4K" 
                      value={portfolioForm.type}
                      onChange={(e) => setPortfolioForm({ ...portfolioForm, type: e.target.value })}
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <Label className="text-xs font-semibold">المدة</Label>
                  <Input 
                    placeholder="03:45" 
                    value={portfolioForm.duration}
                    onChange={(e) => setPortfolioForm({ ...portfolioForm, duration: e.target.value })}
                  />
                </div>

                <div className="space-y-1.5">
                  <Label className="text-xs font-semibold">الكلمات الدلالية (مفصولة بفاصلة)</Label>
                  <Input 
                    placeholder="مكس وماستر, رسم عثماني, جودة 4K" 
                    value={portfolioForm.tags}
                    onChange={(e) => setPortfolioForm({ ...portfolioForm, tags: e.target.value })}
                  />
                </div>

                <div className="space-y-1.5">
                  <Label className="text-xs font-semibold">رابط العمل (YouTube / Audio URL)</Label>
                  <Input 
                    type="url"
                    placeholder="https://..." 
                    value={portfolioForm.mediaUrl}
                    onChange={(e) => setPortfolioForm({ ...portfolioForm, mediaUrl: e.target.value })}
                  />
                </div>

                <div className="space-y-1.5">
                  <Label className="text-xs font-semibold">وصف العمل *</Label>
                  <Textarea 
                    rows={3}
                    required
                    placeholder="تفاصيل الإنتاج والهندسة..."
                    value={portfolioForm.desc}
                    onChange={(e) => setPortfolioForm({ ...portfolioForm, desc: e.target.value })}
                  />
                </div>

                <Button type="submit" className="w-full gap-2">
                  <Plus className="w-4 h-4" />
                  <span>حفظ العمل بالمعرض</span>
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Portfolio List */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-base font-bold text-foreground">
              الأعمال المسجلة ({portfolio.length})
            </h3>
            {portfolio.length === 0 ? (
              <div className="p-8 text-center rounded-2xl border border-dashed border-border text-muted-foreground">
                لا توجد أعمال مضافة بعد.
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {portfolio.map((item) => (
                  <Card key={item.id} className="glass-card border-border/70 p-4 flex flex-col justify-between">
                    <div className="space-y-2">
                      <div className="flex items-start justify-between gap-2">
                        <span className="text-[11px] px-2 py-0.5 rounded-full bg-primary/10 text-primary font-semibold">
                          {item.type}
                        </span>
                        <span className="text-xs text-muted-foreground font-mono">{item.duration}</span>
                      </div>
                      <h4 className="font-heading font-bold text-foreground text-sm">
                        {item.title}
                      </h4>
                      <p className="text-xs text-muted-foreground line-clamp-3">
                        {item.desc}
                      </p>
                      <div className="flex flex-wrap gap-1 pt-1">
                        {item.tags.map((tag, i) => (
                          <span key={i} className="text-[10px] px-1.5 py-0.5 rounded bg-surface-secondary text-muted-foreground border border-border/60">
                            #{tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="pt-3 mt-3 border-t border-border/50 flex items-center justify-between">
                      {item.mediaUrl ? (
                        <a
                          href={item.mediaUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="text-xs text-primary hover:underline inline-flex items-center gap-1"
                        >
                          <Play className="w-3.5 h-3.5" />
                          <span>مشاهدة العمل</span>
                        </a>
                      ) : (
                        <span className="text-xs text-muted-foreground">بدون رابط</span>
                      )}
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleDeletePortfolio(item.id, item.title)}
                        className="h-8 w-8 text-red-500 hover:text-red-600 hover:bg-red-500/10"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 7: CUSTOMERS */}
      {activeTab === "customers" && (
        <div className="space-y-4">
          <h3 className="text-lg font-bold text-foreground">العملاء المسجلين</h3>
          <div className="p-8 text-center rounded-2xl border border-dashed border-border text-muted-foreground">
            جاري تحميل قائمة العملاء...
          </div>
        </div>
      )}

      {/* TAB 8: RECORDINGS */}
      {activeTab === "recordings" && (
        <div className="space-y-4">
          <h3 className="text-lg font-bold text-foreground">طلبات التسجيل الواردة</h3>
          <div className="p-8 text-center rounded-2xl border border-dashed border-border text-muted-foreground">
            جاري تحميل الطلبات...
          </div>
        </div>
      )}

      {/* TAB 9: UPLOAD FINAL */}
      {activeTab === "upload-final" && (
        <div className="space-y-4">
          <h3 className="text-lg font-bold text-foreground">رفع الملفات النهائية للعملاء</h3>
          <div className="p-8 text-center rounded-2xl border border-dashed border-border text-muted-foreground">
            حدد التسجيل لرفع النسخة المعالجة.
          </div>
        </div>
      )}

      {/* TAB 10: ACTIVITY LOGS */}
      {activeTab === "activity" && (
        <div className="space-y-4">
          <h3 className="text-lg font-bold text-foreground">سجلات النشاط</h3>
          <div className="p-8 text-center rounded-2xl border border-dashed border-border text-muted-foreground">
            سجلات حركات النظام.
          </div>
        </div>
      )}

      {/* Change Password Modal */}
      {showPasswordModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
          <Card className="w-full max-w-md glass-card border-border shadow-2xl overflow-hidden">
            <CardHeader className="pb-3 border-b border-border/60">
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg font-bold flex items-center gap-2">
                  <KeyRound className="w-5 h-5 text-primary" />
                  <span>تغيير كلمة مرور المدير</span>
                </CardTitle>
                <button
                  onClick={() => setShowPasswordModal(false)}
                  className="text-muted-foreground hover:text-foreground text-sm font-bold p-1 rounded-lg hover:bg-surface-secondary"
                >
                  ✕
                </button>
              </div>
              <CardDescription className="text-xs">
                تأكد من اختيار كلمة مرور قوية للحفاظ على أمان موقعك واستديو مجد.
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-4">
              <form onSubmit={handleChangePasswordSubmit} className="space-y-4">
                <div className="space-y-1.5">
                  <Label className="text-xs font-semibold">كلمة المرور الحالية *</Label>
                  <Input
                    required
                    type="password"
                    dir="ltr"
                    className="font-mono text-xs"
                    placeholder="••••••••••••"
                    value={passwordChangeData.currentPassword}
                    onChange={(e) => setPasswordChangeData({ ...passwordChangeData, currentPassword: e.target.value })}
                  />
                </div>

                <div className="space-y-1.5">
                  <Label className="text-xs font-semibold">كلمة المرور الجديدة (6 أحرف على الأقل) *</Label>
                  <Input
                    required
                    type="password"
                    dir="ltr"
                    className="font-mono text-xs"
                    placeholder="••••••••••••"
                    value={passwordChangeData.newPassword}
                    onChange={(e) => setPasswordChangeData({ ...passwordChangeData, newPassword: e.target.value })}
                  />
                </div>

                <div className="space-y-1.5">
                  <Label className="text-xs font-semibold">تأكيد كلمة المرور الجديدة *</Label>
                  <Input
                    required
                    type="password"
                    dir="ltr"
                    className="font-mono text-xs"
                    placeholder="••••••••••••"
                    value={passwordChangeData.confirmPassword}
                    onChange={(e) => setPasswordChangeData({ ...passwordChangeData, confirmPassword: e.target.value })}
                  />
                </div>

                <div className="flex items-center justify-end gap-2 pt-3 border-t border-border/50">
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => setShowPasswordModal(false)}
                  >
                    إلغاء
                  </Button>
                  <Button
                    type="submit"
                    size="sm"
                    disabled={passwordChangeLoading}
                    className="gap-2"
                  >
                    <KeyRound className="w-4 h-4" />
                    <span>{passwordChangeLoading ? "جاري التحديث..." : "حفظ كلمة المرور الجديدة"}</span>
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Video Preview Modal */}
      <StudioVideoModal
        isOpen={Boolean(previewVideo)}
        onClose={() => setPreviewVideo(null)}
        video={previewVideo}
      />

    </div>
  );
}
