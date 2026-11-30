import { siteConfig } from "@/config/site";
import { FileText } from "lucide-react";

export const metadata = {
  title: `شروط الخدمة | ${siteConfig.name}`,
  description: "شروط وضوابط استخدام خدمات استديو مجد للقرآن الكريم.",
};

export default function TermsPage() {
  return (
    <div className="container mx-auto px-4 md:px-8 py-12 md:py-20 max-w-4xl relative overflow-hidden">
      {/* Ambient background glows */}
      <div className="ambient-glow-circle top-10 left-1/4 w-80 h-80 bg-primary/10" />

      <div className="glass-card rounded-3xl p-8 md:p-14 border border-border/80 shadow-elevated relative z-10">
        
        <div className="flex items-center gap-3 mb-6">
          <div className="h-12 w-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center border border-primary/20">
            <FileText className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-3xl md:text-4xl font-bold font-heading text-foreground">
              شروط وأحكام الخدمة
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
              1. قبول الشروط
            </h2>
            <p className="text-muted-foreground">
              عند طلبك لأي من خدمات استديو مجد للقرآن الكريم (هندسة صوتية، تنقية، مكس، مونتاج مرئي، أو باقات إنتاج)، فإنك توافق على الالتزام ببنود هذه الاتفاقية التي تهدف لضمان أعلى معايير الجودة ورضا الطرفين.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold font-heading text-foreground flex items-center gap-2">
              <span className="w-1.5 h-5 rounded-full bg-primary" />
              2. جودة المادة الخام المرسلة
            </h2>
            <p className="text-muted-foreground">
              يبذل مهندس الصوت أقصى طاقة لمعالجة وترميم التسجيل الصوتي، وتعتمد النتيجة النهائية بشكل إيجابي على جودة التسجيل الأولي؛ لذا ننصح دائماً باتباع إرشادات التسجيل الهادئ وتقريب الميكروفون الموصى بها من قبلنا قبل بدء التسجيل.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold font-heading text-foreground flex items-center gap-2">
              <span className="w-1.5 h-5 rounded-full bg-primary" />
              3. سياسة التعديلات والمراجعات
            </h2>
            <p className="text-muted-foreground">
              تتضمن كل باقة عدداً محدداً من المراجعات المجانية (من تعديل إلى تعديلين حسب الباقة) لضبط طبقة الصدى، وتوازن الموسيقى المحيطة إن وُجدت، أو تعديل شكل النص المرئي. يتم تقديم ملاحظات المراجعة خلال 7 أيام من تاريخ تسليم المسودة الأولى.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold font-heading text-foreground flex items-center gap-2">
              <span className="w-1.5 h-5 rounded-full bg-primary" />
              4. التسليم والاعتماد النهائي
            </h2>
            <p className="text-muted-foreground">
              يتم تسليم الملفات النهائية بالصيغ المعتمدة المتفق عليها (WAV/MP3 للتسجيلات الصوتية، وMP4 عالي الدقة 4K للفيديوهات) عبر روابط تحميل سحابية خاصة بالقارئ.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold font-heading text-foreground flex items-center gap-2">
              <span className="w-1.5 h-5 rounded-full bg-primary" />
              5. قدسية المحتوى القرآني
            </h2>
            <p className="text-muted-foreground">
              يحرص استديو مجد على عدم إضافة أي مؤثرات صوتية تخل بخشوع وهيبة القرآن الكريم أو تخالف الإجماع الشرعي في ترتيل وتجويد كتاب الله تعالى.
            </p>
          </section>
        </div>

      </div>
    </div>
  );
}
