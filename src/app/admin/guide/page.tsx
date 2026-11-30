"use client";

import * as React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { 
  Download, ArrowLeft, Printer, CheckCircle2, Film, Mic, 
  Image as ImageIcon, Palette, ArrowDown, Sparkles, Database, Globe,
  ShieldCheck
} from "lucide-react";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";

export default function AdminGuidePage() {
  const [isExporting, setIsExporting] = React.useState(false);
  const guideRef = React.useRef<HTMLDivElement>(null);

  const handleDownloadPdf = async () => {
    if (!guideRef.current) return;
    setIsExporting(true);

    try {
      const element = guideRef.current;
      const canvas = await html2canvas(element, {
        scale: 2,
        useCORS: true,
        logging: false,
        backgroundColor: "#ffffff",
      });

      const imgData = canvas.toDataURL("image/jpeg", 0.95);
      const pdf = new jsPDF({
        orientation: "portrait",
        unit: "mm",
        format: "a4",
      });

      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = pdf.internal.pageSize.getHeight();
      const imgWidth = canvas.width;
      const imgHeight = canvas.height;
      const ratio = imgWidth / imgHeight;

      const renderedHeight = pdfWidth / ratio;
      let heightLeft = renderedHeight;
      let position = 0;

      // Add first page
      pdf.addImage(imgData, "JPEG", 0, position, pdfWidth, renderedHeight);
      heightLeft -= pdfHeight;

      // Add remaining pages if document is long
      while (heightLeft > 0) {
        position = heightLeft - renderedHeight;
        pdf.addPage();
        pdf.addImage(imgData, "JPEG", 0, position, pdfWidth, renderedHeight);
        heightLeft -= pdfHeight;
      }

      pdf.save("Majd_Studio_Database_Guide.pdf");
    } catch (err) {
      console.error("PDF generation failed, falling back to print", err);
      window.print();
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="container mx-auto px-4 md:px-8 py-10 md:py-16">
      
      {/* Header action bar (hidden during print) */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-8 mb-8 border-b border-border/70 print:hidden">
        <div className="flex items-center gap-3">
          <Button asChild variant="outline" size="sm" className="gap-2">
            <Link href="/admin">
              <ArrowLeft className="w-4 h-4 rotate-180" />
              <span>العودة للوحة التحكم</span>
            </Link>
          </Button>
          <span className="text-xs text-muted-foreground font-mono">/admin/guide</span>
        </div>

        <div className="flex items-center gap-3">
          <Button
            onClick={() => window.print()}
            variant="outline"
            className="gap-2 text-xs md:text-sm"
          >
            <Printer className="w-4 h-4" />
            <span>طباعة مباشرة</span>
          </Button>

          <Button
            onClick={handleDownloadPdf}
            disabled={isExporting}
            className="gap-2 text-xs md:text-sm shadow-md"
          >
            <Download className={`w-4 h-4 ${isExporting ? "animate-bounce" : ""}`} />
            <span>{isExporting ? "جاري إنشاء الـ PDF..." : "تنزيل دليل الـ PDF (Flowchart)"}</span>
          </Button>
        </div>
      </div>

      {/* Printable Document Container */}
      <div 
        ref={guideRef}
        id="pdf-content-area"
        className="bg-white text-slate-900 dark:bg-slate-950 dark:text-slate-100 p-8 md:p-14 rounded-3xl border border-border shadow-xl max-w-4xl mx-auto space-y-12"
      >
        
        {/* Document Header */}
        <div className="text-center space-y-4 pb-8 border-b border-slate-200 dark:border-slate-800">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 text-xs font-bold border border-emerald-200 dark:border-emerald-800">
            <Sparkles className="w-4 h-4" />
            <span>استديو مجد للقرآن الكريم • Majd Quran Studio</span>
          </div>

          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight">
            دليل إدارة وتحديث قاعدة البيانات
          </h1>

          <p className="text-base text-slate-600 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed">
            مخطط تدفق العمل (Flowcharts) والخطوات العملية لإضافة الفيديوهات، الملفات الصوتية، خلفيات الشاشة، وأيقونات الـ SVG بكل سهولة واحترافية.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-semibold text-slate-500 pt-2">
            <span className="flex items-center gap-1.5">
              <Database className="w-4 h-4 text-emerald-600" />
              قاعدة البيانات: Node.js Built-in SQLite
            </span>
            <span>•</span>
            <span className="flex items-center gap-1.5">
              <Globe className="w-4 h-4 text-blue-600" />
              المسار: /admin
            </span>
            <span>•</span>
            <span>الإصدار 1.0</span>
          </div>
        </div>

        {/* Global Architecture Overview Flowchart */}
        <div className="space-y-4">
          <h2 className="text-xl md:text-2xl font-bold flex items-center gap-2 text-slate-900 dark:text-slate-100">
            <Database className="w-6 h-6 text-emerald-600" />
            <span>نظرة عامة على دورة البيانات (How It Works)</span>
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-3 text-center">
            <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/60 space-y-2">
              <div className="w-8 h-8 rounded-full bg-emerald-600 text-white font-bold flex items-center justify-center mx-auto text-sm">
                1
              </div>
              <h3 className="font-bold text-sm">إدخال البيانات</h3>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                من لوحة التحكم /admin عبر النماذج الذكية.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-blue-50 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-800/60 space-y-2">
              <div className="w-8 h-8 rounded-full bg-blue-600 text-white font-bold flex items-center justify-center mx-auto text-sm">
                2
              </div>
              <h3 className="font-bold text-sm">REST API</h3>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                تحقق فوري من الحقول وصلاحية الروابط.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-purple-50 dark:bg-purple-950/40 border border-purple-200 dark:border-purple-800/60 space-y-2">
              <div className="w-8 h-8 rounded-full bg-purple-600 text-white font-bold flex items-center justify-center mx-auto text-sm">
                3
              </div>
              <h3 className="font-bold text-sm">حفظ SQLite</h3>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                تخزين دائم في ملف data/studio.sqlite.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/60 space-y-2">
              <div className="w-8 h-8 rounded-full bg-amber-600 text-white font-bold flex items-center justify-center mx-auto text-sm">
                4
              </div>
              <h3 className="font-bold text-sm">ظهور فوري للزوار</h3>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                تحديث تلقائي في صفحات المعرض والمشغل والموقع.
              </p>
            </div>
          </div>
        </div>

        {/* SECTION 0: AUTHENTICATION & LOGIN FLOWCHART */}
        <div className="space-y-6 pt-6 border-t border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-100 dark:bg-emerald-950 text-emerald-600 flex items-center justify-center font-bold">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xl md:text-2xl font-bold">
                0. مخطط تسجيل الدخول والأمان الحصري (Admin Login & Security)
              </h2>
              <p className="text-xs text-slate-500">حماية كاملة بحيث لا يمكن لأي شخص الدخول للوحة التحكم إلا بكلمة المرور</p>
            </div>
          </div>

          <div className="space-y-3 bg-slate-50 dark:bg-slate-900/50 p-6 rounded-2xl border border-slate-200 dark:border-slate-800">
            {/* Step 1 */}
            <div className="flex items-start gap-4">
              <div className="w-7 h-7 rounded-full bg-emerald-600 text-white flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                أ
              </div>
              <div className="space-y-1">
                <h4 className="font-bold text-sm">الانتقال إلى صفحة تسجيل الدخول</h4>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  عند زيارة أي صفحة إدارية مثل <code className="bg-slate-200 dark:bg-slate-800 px-1 py-0.5 rounded text-[11px]">/admin</code>، سيتم تحويلك تلقائياً لصفحة الدخول <code className="bg-slate-200 dark:bg-slate-800 px-1 py-0.5 rounded text-[11px]">/admin/login</code> عبر نظام الحماية المدمج.
                </p>
              </div>
            </div>

            <div className="flex justify-center text-slate-400">
              <ArrowDown className="w-4 h-4" />
            </div>

            {/* Step 2 */}
            <div className="flex items-start gap-4">
              <div className="w-7 h-7 rounded-full bg-emerald-600 text-white flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                ب
              </div>
              <div className="space-y-1">
                <h4 className="font-bold text-sm">إدخال بيانات المدير الحصرية</h4>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  اسم مستخدم المدير: <strong className="text-emerald-600 font-mono">Khelad@attia</strong> • كلمة المرور: <strong className="text-emerald-600 font-mono">123456</strong>
                </p>
                <div className="mt-2 p-2.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-[11px] text-emerald-800 dark:text-emerald-300">
                  <strong>وضع المشاهدة للعملاء (Customer Viewer Mode):</strong> العملاء وزوار الموقع يشاهدون فقط واجهة الموقع التفاعلية (المشغل، المعرض، الخلفيات)، ولا يمكنهم إطلاقاً رؤية قاعدة البيانات أو جداول التحكم. الدخول لقاعدة البيانات متاح حصرياً للمدير عبر تسجيل الدخول.
                </div>
              </div>
            </div>

            <div className="flex justify-center text-slate-400">
              <ArrowDown className="w-4 h-4" />
            </div>

            {/* Step 3 */}
            <div className="flex items-start gap-4">
              <div className="w-7 h-7 rounded-full bg-emerald-600 text-white flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                ج
              </div>
              <div className="space-y-1">
                <h4 className="font-bold text-sm">التحقق والتشفير العالي (PBKDF2 + HMAC)</h4>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  يتم التحقق من كلمة المرور مشفرة بأحدث معايير الأمان، ويتم حفظ جلسة عمل مشفرة لا يمكن تزويرها على جهازك.
                </p>
              </div>
            </div>

            <div className="flex justify-center text-slate-400">
              <ArrowDown className="w-4 h-4" />
            </div>

            {/* Step 4 */}
            <div className="flex items-start gap-4">
              <div className="w-7 h-7 rounded-full bg-emerald-600 text-white flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                <CheckCircle2 className="w-4 h-4" />
              </div>
              <div className="space-y-1">
                <h4 className="font-bold text-sm text-emerald-700 dark:text-emerald-400">تغيير كلمة المرور وتسجيل الخروج</h4>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  يمكنك في أي وقت تغيير كلمة المرور عبر زر &quot;كلمة المرور&quot; في أعلى لوحة التحكم، أو الخروج بنقرة زر &quot;خروج&quot;.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* SECTION 1: VIDEOS FLOWCHART */}
        <div className="space-y-6 pt-6 border-t border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-red-100 dark:bg-red-950 text-red-600 flex items-center justify-center font-bold">
              <Film className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xl md:text-2xl font-bold">
                1. مخطط إضافة وتحديث الفيديوهات والريلز (Videos Flowchart)
              </h2>
              <p className="text-xs text-slate-500">خاص بفيديوهات اليوتيوب، الريلز، ومقاطع الشورتس</p>
            </div>
          </div>

          <div className="space-y-3 bg-slate-50 dark:bg-slate-900/50 p-6 rounded-2xl border border-slate-200 dark:border-slate-800">
            {/* Step 1 */}
            <div className="flex items-start gap-4">
              <div className="w-7 h-7 rounded-full bg-red-600 text-white flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                أ
              </div>
              <div className="space-y-1">
                <h4 className="font-bold text-sm">تجهيز رابط الفيديو</h4>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  انسخ رابط الفيديو من يوتيوب أو شورتس، مثل: <code className="bg-slate-200 dark:bg-slate-800 px-1 py-0.5 rounded text-[11px]">https://youtube.com/watch?v=xyz</code> أو رابط MP4 مباشر.
                </p>
              </div>
            </div>

            <div className="flex justify-center text-slate-400">
              <ArrowDown className="w-4 h-4" />
            </div>

            {/* Step 2 */}
            <div className="flex items-start gap-4">
              <div className="w-7 h-7 rounded-full bg-red-600 text-white flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                ب
              </div>
              <div className="space-y-1">
                <h4 className="font-bold text-sm">فتح لوحة التحكم والدخول لتبويب &quot;الفيديوهات والريلز&quot;</h4>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  انتقل إلى الرابط <span className="font-mono text-emerald-600 font-semibold">/admin</span> ثم انقر على تبويب &quot;الفيديوهات والريلز&quot;.
                </p>
              </div>
            </div>

            <div className="flex justify-center text-slate-400">
              <ArrowDown className="w-4 h-4" />
            </div>

            {/* Step 3 */}
            <div className="flex items-start gap-4">
              <div className="w-7 h-7 rounded-full bg-red-600 text-white flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                ج
              </div>
              <div className="space-y-1">
                <h4 className="font-bold text-sm">ملء البيانات في النموذج</h4>
                <ul className="text-xs text-slate-600 dark:text-slate-400 list-disc list-inside space-y-1">
                  <li><strong>العنوان:</strong> اسم التلاوة أو المقطع (مثال: تلاوة سورة الرحمن 4K).</li>
                  <li><strong>الرابط:</strong> لصق رابط الفيديو.</li>
                  <li><strong>النوع:</strong> اختر &quot;فيديو أفقي&quot; أو &quot;ريلز عمودي&quot;.</li>
                  <li><strong>القارئ والسورة والمدة:</strong> بيانات وصفية إضافية لإثراء العرض.</li>
                </ul>
              </div>
            </div>

            <div className="flex justify-center text-slate-400">
              <ArrowDown className="w-4 h-4" />
            </div>

            {/* Step 4 */}
            <div className="flex items-start gap-4">
              <div className="w-7 h-7 rounded-full bg-emerald-600 text-white flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                <CheckCircle2 className="w-4 h-4" />
              </div>
              <div className="space-y-1">
                <h4 className="font-bold text-sm text-emerald-700 dark:text-emerald-400">الضغط على &quot;حفظ الفيديو&quot;</h4>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  يتم إدراج الفيديو فوراً في جدول <code className="text-xs font-mono">media</code> بقاعدة البيانات وتحديث قائمة المعرض تلقائياً.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* SECTION 2: SOUNDS FLOWCHART */}
        <div className="space-y-6 pt-6 border-t border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-100 dark:bg-amber-950 text-amber-600 flex items-center justify-center font-bold">
              <Mic className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xl md:text-2xl font-bold">
                2. مخطط إضافة المقاطع الصوتية (Sound Tracks Flowchart)
              </h2>
              <p className="text-xs text-slate-500">خاص بمشغل الاستديو ومقارنة نقاء الصوت الماستر مقابل الخام</p>
            </div>
          </div>

          <div className="space-y-3 bg-slate-50 dark:bg-slate-900/50 p-6 rounded-2xl border border-slate-200 dark:border-slate-800">
            {/* Step 1 */}
            <div className="flex items-start gap-4">
              <div className="w-7 h-7 rounded-full bg-amber-600 text-white flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                أ
              </div>
              <div className="space-y-1">
                <h4 className="font-bold text-sm">تجهيز رابط الملف الصوتي</h4>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  تأكد من أن الملف الصوتي بصيغة MP3 أو WAV أو OGG ومرفوع على سيرفر سريع أو مجلد <code className="text-[11px] font-mono">/public/audio/</code>.
                </p>
              </div>
            </div>

            <div className="flex justify-center text-slate-400">
              <ArrowDown className="w-4 h-4" />
            </div>

            {/* Step 2 */}
            <div className="flex items-start gap-4">
              <div className="w-7 h-7 rounded-full bg-amber-600 text-white flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                ب
              </div>
              <div className="space-y-1">
                <h4 className="font-bold text-sm">الدخول لتبويب &quot;الصوتيات والمؤثرات&quot;</h4>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  في لوحة التحكم <span className="font-mono text-emerald-600 font-semibold">/admin</span>، اختر تبويب &quot;الصوتيات والمؤثرات&quot;.
                </p>
              </div>
            </div>

            <div className="flex justify-center text-slate-400">
              <ArrowDown className="w-4 h-4" />
            </div>

            {/* Step 3 */}
            <div className="flex items-start gap-4">
              <div className="w-7 h-7 rounded-full bg-amber-600 text-white flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                ج
              </div>
              <div className="space-y-1">
                <h4 className="font-bold text-sm">إدخال خصائص التسجيل</h4>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  أدخل عنوان التلاوة، القارئ، السورة، والمدة بالثواني (مثال: 78 ثانية)، ورابط التسجيل قبل التنقية (Raw URL) لإتاحة ميزة المقارنة الحية.
                </p>
              </div>
            </div>

            <div className="flex justify-center text-slate-400">
              <ArrowDown className="w-4 h-4" />
            </div>

            {/* Step 4 */}
            <div className="flex items-start gap-4">
              <div className="w-7 h-7 rounded-full bg-emerald-600 text-white flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                <CheckCircle2 className="w-4 h-4" />
              </div>
              <div className="space-y-1">
                <h4 className="font-bold text-sm text-emerald-700 dark:text-emerald-400">الحفظ والمعاينة الصوتية</h4>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  يظهر المقطع في المشغل المدمج بلوحة التحكم، ويصبح متاحاً فوراً لزوار الصفحة الرئيسية في وحدة الماسترينج!
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* SECTION 3: WALLPAPERS FLOWCHART */}
        <div className="space-y-6 pt-6 border-t border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-100 dark:bg-emerald-950 text-emerald-600 flex items-center justify-center font-bold">
              <ImageIcon className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xl md:text-2xl font-bold">
                3. مخطط إضافة خلفيات الشاشة (Wallpapers Flowchart)
              </h2>
              <p className="text-xs text-slate-500">خاص بصفحة &quot;ذاكر معي مع القرآن&quot; وأجواء الاستديو الهادئة</p>
            </div>
          </div>

          <div className="space-y-3 bg-slate-50 dark:bg-slate-900/50 p-6 rounded-2xl border border-slate-200 dark:border-slate-800">
            {/* Step 1 */}
            <div className="flex items-start gap-4">
              <div className="w-7 h-7 rounded-full bg-emerald-600 text-white flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                أ
              </div>
              <div className="space-y-1">
                <h4 className="font-bold text-sm">اختيار صورة عالية الدقة (1920x1080)</h4>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  يفضل صور هادئة ومظلمة نسبياً (محراب مسجد، مصحف، سماء ليلية) لضمان وضوح نصوص المؤقت والقرآن.
                </p>
              </div>
            </div>

            <div className="flex justify-center text-slate-400">
              <ArrowDown className="w-4 h-4" />
            </div>

            {/* Step 2 */}
            <div className="flex items-start gap-4">
              <div className="w-7 h-7 rounded-full bg-emerald-600 text-white flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                ب
              </div>
              <div className="space-y-1">
                <h4 className="font-bold text-sm">الدخول لتبويب &quot;خلفيات الشاشة&quot;</h4>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  الصق رابط الصورة، وسيظهر مربع المعاينة الحية فوراً للتحقق من أبعاد وجودة الصورة.
                </p>
              </div>
            </div>

            <div className="flex justify-center text-slate-400">
              <ArrowDown className="w-4 h-4" />
            </div>

            {/* Step 3 */}
            <div className="flex items-start gap-4">
              <div className="w-7 h-7 rounded-full bg-emerald-600 text-white flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                <CheckCircle2 className="w-4 h-4" />
              </div>
              <div className="space-y-1">
                <h4 className="font-bold text-sm text-emerald-700 dark:text-emerald-400">حفظ الخلفية وتطبيقها</h4>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  تظهر الخلفية كزر اختيار جديد في شريط أجواء الخلفية بصفحة <code className="text-xs font-mono">/study-with-me</code>.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* SECTION 4: SVG ICONS FLOWCHART */}
        <div className="space-y-6 pt-6 border-t border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-purple-100 dark:bg-purple-950 text-purple-600 flex items-center justify-center font-bold">
              <Palette className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xl md:text-2xl font-bold">
                4. مخطط إضافة أيقونات SVG (SVG Icons Flowchart)
              </h2>
              <p className="text-xs text-slate-500">خاص بالأيقونات الهندسية والرموز الإسلامية المخصصة</p>
            </div>
          </div>

          <div className="space-y-3 bg-slate-50 dark:bg-slate-900/50 p-6 rounded-2xl border border-slate-200 dark:border-slate-800">
            {/* Step 1 */}
            <div className="flex items-start gap-4">
              <div className="w-7 h-7 rounded-full bg-purple-600 text-white flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                أ
              </div>
              <div className="space-y-1">
                <h4 className="font-bold text-sm">نسخ كود الـ SVG المباشر</h4>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  انسخ وسم <code className="text-[11px] font-mono">&lt;svg ...&gt;...&lt;/svg&gt;</code> من أي موقع أيقونات مثل Lucide Icons أو Flaticon أو Figma.
                </p>
              </div>
            </div>

            <div className="flex justify-center text-slate-400">
              <ArrowDown className="w-4 h-4" />
            </div>

            {/* Step 2 */}
            <div className="flex items-start gap-4">
              <div className="w-7 h-7 rounded-full bg-purple-600 text-white flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                ب
              </div>
              <div className="space-y-1">
                <h4 className="font-bold text-sm">لصق الكود والتحقق من المعاينة الحية</h4>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  في تبويب &quot;أيقونات SVG&quot;، الصق الكود واكتب معرفاً بالإنجليزية (مثل: <code className="font-mono text-[11px]">QuranCrescent</code>). ستشاهد الأيقونة تظهر فوراً في مربع المعاينة.
                </p>
              </div>
            </div>

            <div className="flex justify-center text-slate-400">
              <ArrowDown className="w-4 h-4" />
            </div>

            {/* Step 3 */}
            <div className="flex items-start gap-4">
              <div className="w-7 h-7 rounded-full bg-emerald-600 text-white flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                <CheckCircle2 className="w-4 h-4" />
              </div>
              <div className="space-y-1">
                <h4 className="font-bold text-sm text-emerald-700 dark:text-emerald-400">حفظ الأيقونة</h4>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  يتم تخزين كود الأيقونة في قاعدة البيانات ويمكن نسخها بضغطة زر أو استخدامها لخدماتك وبطاقات الموقع.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Notes */}
        <div className="p-6 rounded-2xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs space-y-2 text-slate-600 dark:text-slate-400">
          <p className="font-bold text-slate-900 dark:text-slate-100">
            ملاحظات فنية هامة:
          </p>
          <ul className="list-disc list-inside space-y-1">
            <li>قاعدة البيانات تحفظ تلقائياً في ملف <code className="font-mono font-semibold">data/studio.sqlite</code> داخل المشروع.</li>
            <li>لأخذ نسخة احتياطية (Backup)، يمكنك ببساطة نسخ ملف <code className="font-mono font-semibold">studio.sqlite</code> إلى أي مجلد خارجي.</li>
            <li>لحذف أي عنصر أو تعديله، يكفي الضغط على زر سلة المهملات بجانب العنصر في لوحة التحكم وسيتم تحديث الواجهة فوراً.</li>
          </ul>
        </div>

      </div>

    </div>
  );
}
