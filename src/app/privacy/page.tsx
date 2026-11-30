import { siteConfig } from "@/config/site";
import { Lock } from "lucide-react";

export const metadata = {
  title: `سياسة الخصوصية | ${siteConfig.name}`,
  description: "سياسة الخصوصية وحماية البيانات والتسجيلات الصوتية في استديو مجد للقرآن الكريم.",
};

export default function PrivacyPage() {
  return (
    <div className="container mx-auto px-4 md:px-8 py-12 md:py-20 max-w-4xl relative overflow-hidden">
      {/* Ambient background glows */}
      <div className="ambient-glow-circle top-10 right-1/4 w-80 h-80 bg-primary/10" />

      <div className="glass-card rounded-3xl p-8 md:p-14 border border-border/80 shadow-elevated relative z-10">
        
        <div className="flex items-center gap-3 mb-6">
          <div className="h-12 w-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center border border-primary/20">
            <Lock className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-3xl md:text-4xl font-bold font-heading text-foreground">
              سياسة الخصوصية وسرية التسجيلات
            </h1>
            <p className="text-xs text-muted-foreground mt-1">
              آخر تحديث: 2026 • استديو مجد للقرآن الكريم
            </p>
          </div>
        </div>

        <div className="space-y-8 text-sm md:text-base leading-relaxed text-foreground/90 pt-4 border-t border-border/60">
          <section className="space-y-3">
            <h2 className="text-xl font-bold font-heading text-foreground flex items-center gap-2">
              <span className="w-1.5 h-5 rounded-full bg-primary" />
              1. جمع المعلومات والتسجيلات الصوتية
            </h2>
            <p className="text-muted-foreground">
              نقوم بجمع البيانات الضرورية لتقديم خدمات الهندسة الصوتية، والتي تشمل: الاسم، رقم الهاتف للتواصل عبر واتساب، البريد الإلكتروني، والملفات الصوتية والمرئية التي يشاركها القارئ معنا لغرض المعالجة أو المونتاج.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold font-heading text-foreground flex items-center gap-2">
              <span className="w-1.5 h-5 rounded-full bg-primary" />
              2. سرية التسجيلات القرآنية غير المنشورة
            </h2>
            <p className="text-muted-foreground">
              نلتزم بأعلى درجات الأمان والسرية لجميع التسجيلات الصوتية ومشاريع الختمات قبل موعد نشرها الرسمي. لا يتم مشاركة أو تسريب أي ملف صوتي لأي جهة خارجية تحت أي ظرف.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold font-heading text-foreground flex items-center gap-2">
              <span className="w-1.5 h-5 rounded-full bg-primary" />
              3. حقوق الملكية الفكرية للقارئ
            </h2>
            <p className="text-muted-foreground">
              يحتفظ القارئ أو الجهة الطالبة بالملكية الفكرية الكاملة للتلاوات والتسجيلات ومحتوى الفيديوهات. دور استديو مجد ينحصر في تقديم المعالجة الفنية والهندسية فقط دون ادعاء أي حقوق ملكية فكرية على المادة القرآنية.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold font-heading text-foreground flex items-center gap-2">
              <span className="w-1.5 h-5 rounded-full bg-primary" />
              4. استخدام نماذج الأعمال في المعرض
            </h2>
            <p className="text-muted-foreground">
              لا نقوم بنشر أو تضمين أي عينة من أعمال القارئ ضمن معرض أعمالنا على الموقع أو قنوات التواصل الاجتماعي إلا بعد الحصول على موافقة خطية أو شفهية صريحة منه بعد النشر الرسمي.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold font-heading text-foreground flex items-center gap-2">
              <span className="w-1.5 h-5 rounded-full bg-primary" />
              5. التواصل والاستفسار
            </h2>
            <p className="text-muted-foreground">
              إذا كانت لديك أي أسئلة حول سياسة الخصوصية أو سرية بياناتك، يمكنك التواصل معنا مباشرة عبر البريد الإلكتروني: {siteConfig.contact.email}.
            </p>
          </section>
        </div>

      </div>
    </div>
  );
}
