import { DatabaseSync } from 'node:sqlite';
import path from 'node:path';
import fs from 'node:fs';
import { hashPassword } from '@/lib/auth';

let dbInstance: DatabaseSync | null = null;

export function getDatabase(): DatabaseSync {
  if (dbInstance) {
    return dbInstance;
  }

  const dataDir = path.join(process.cwd(), 'data');
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }

  const dbPath = path.join(dataDir, 'studio.sqlite');
  const db = new DatabaseSync(dbPath);

  // Enable WAL mode for high concurrency
  db.exec('PRAGMA journal_mode = WAL;');

  // Create tables
  db.exec(`
    CREATE TABLE IF NOT EXISTS media (
      id TEXT PRIMARY KEY,
      type TEXT NOT NULL,
      title NOT NULL,
      url TEXT NOT NULL,
      embed_url TEXT,
      description TEXT,
      duration TEXT,
      category TEXT,
      is_featured INTEGER DEFAULT 0,
      reciter TEXT,
      surah TEXT,
      raw_url TEXT,
      cover_image TEXT,
      extra_data TEXT,
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS icons (
      id TEXT PRIMARY KEY,
      name TEXT UNIQUE NOT NULL,
      label TEXT NOT NULL,
      svg_code TEXT NOT NULL,
      category TEXT NOT NULL,
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS portfolio (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      category TEXT NOT NULL,
      type TEXT NOT NULL,
      desc TEXT NOT NULL,
      duration TEXT NOT NULL,
      tags TEXT NOT NULL,
      media_url TEXT,
      cover_image TEXT,
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS services (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      description TEXT NOT NULL,
      icon TEXT NOT NULL,
      highlights TEXT NOT NULL,
      order_index INTEGER DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS packages (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      price TEXT NOT NULL,
      currency TEXT NOT NULL,
      description TEXT NOT NULL,
      features TEXT NOT NULL,
      limitations TEXT NOT NULL,
      popular INTEGER DEFAULT 0,
      cta TEXT NOT NULL,
      is_custom INTEGER DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS admin_users (
      username TEXT PRIMARY KEY,
      password_hash TEXT NOT NULL,
      salt TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      email TEXT UNIQUE NOT NULL,
      password_hash TEXT NOT NULL,
      salt TEXT NOT NULL,
      role TEXT DEFAULT 'user',
      phone TEXT,
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS profiles (
      user_id TEXT PRIMARY KEY,
      bio TEXT,
      avatar_url TEXT,
      preferences TEXT,
      updated_at TEXT NOT NULL,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS recordings (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL,
      title TEXT NOT NULL,
      surah TEXT,
      status TEXT DEFAULT 'pending',
      notes TEXT,
      admin_notes TEXT,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS recording_files (
      id TEXT PRIMARY KEY,
      recording_id TEXT NOT NULL,
      file_type TEXT NOT NULL,
      file_name TEXT NOT NULL,
      file_path TEXT NOT NULL,
      file_size INTEGER,
      mime_type TEXT,
      duration INTEGER,
      uploaded_by TEXT,
      created_at TEXT NOT NULL,
      FOREIGN KEY (recording_id) REFERENCES recordings(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS notifications (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL,
      title TEXT NOT NULL,
      message TEXT NOT NULL,
      is_read INTEGER DEFAULT 0,
      link TEXT,
      created_at TEXT NOT NULL,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS activity_logs (
      id TEXT PRIMARY KEY,
      user_id TEXT,
      action TEXT NOT NULL,
      details TEXT,
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS studio_settings (
      key TEXT PRIMARY KEY,
      value TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );
  `);

  // Run seeding if tables are empty
  seedDatabase(db);

  dbInstance = db;
  return dbInstance;
}

function seedDatabase(db: DatabaseSync) {
  // Check if media table has rows
  const mediaCountStmt = db.prepare('SELECT COUNT(*) as count FROM media');
  const mediaCount = (mediaCountStmt.get() as { count: number }).count;

  if (mediaCount === 0) {
    const insertMedia = db.prepare(`
      INSERT INTO media (
        id, type, title, url, embed_url, description, duration, category, 
        is_featured, reciter, surah, raw_url, extra_data, created_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    const now = new Date().toISOString();

    // Videos
    insertMedia.run(
      'vid-1', 'video', 'تلاوة سورة الرحمن - جودة 4K',
      'https://www.youtube.com/watch?v=sample1', 'https://www.youtube.com/embed/sample1',
      'مونتاج مرئي سينمائي مع هندسة صوتية دقيقة وتزامن الخط العثماني.',
      '03:45', 'video', 1, 'الشيخ مجد', 'الرحمن', '', null, now
    );
    insertMedia.run(
      'vid-2', 'video', 'مقطع ريلز - سورة الفجر',
      'https://www.youtube.com/shorts/sample2', 'https://www.youtube.com/embed/sample2',
      'فيديو عمودي سريع التأثير مصمم للمنصات الرقمية لزيادة الوصول والتفاعل.',
      '00:58', 'reels', 1, 'القارئ أحمد', 'الفجر', '', null, now
    );
    insertMedia.run(
      'vid-3', 'video', 'الآيات المكتوبة - سورة الملك',
      'https://www.youtube.com/watch?v=sample3', 'https://www.youtube.com/embed/sample3',
      'عرض مريح للعين مع تحريك سلس للكلمات أثناء ترتيل القارئ.',
      '06:15', 'video', 0, 'القارئ عبدالله', 'الملك', '', null, now
    );

    // Sounds
    insertMedia.run(
      'snd-1', 'sound', 'سورة الرحمن - تلاوة خاشعة',
      'https://actions.google.com/sounds/v1/water/rain_heavy.ogg', '',
      'معالجة كاملة: مكس، ضبط الصدى القرآني الموزون، وماسترينج احترافي.',
      '78', 'audio', 1, 'قارئ معتمد', 'الرحمن', '', null, now
    );
    insertMedia.run(
      'snd-2', 'sound', 'تنقية تسجيل مسجدي - سورة مريم',
      'https://actions.google.com/sounds/v1/ambiences/outdoor_market.ogg', '',
      'إزالة الضوضاء المحيطة والصدى غير المنتظم وإبراز طبقات الصوت.',
      '54', 'audio', 1, 'تسجيل ميداني', 'مريم', '', null, now
    );
    insertMedia.run(
      'snd-3', 'sound', 'ريلز منصات التواصل - سورة الفجر',
      'https://actions.google.com/sounds/v1/foley/drawbridge_lower.ogg', '',
      'ماسترينج ديناميكي مخصص لإنستغرام وتيك توك مع استقرار النطاق الصوتي.',
      '45', 'reels', 1, 'قارئ شاب', 'الفجر', '', null, now
    );

    // Wallpapers
    insertMedia.run(
      'wal-1', 'wallpaper', 'محراب مسجد النور - أضواء روحانية',
      'https://images.unsplash.com/photo-1542816417-0983c9c9ad53?auto=format&fit=crop&w=1920&q=80', '',
      'خلفية محراب مسجد هادئة ومريحة للعين مخصصة لصفحة ذاكر معي واستديو التلاوة.',
      '', 'mosque', 1, '', '', '', null, now
    );
    insertMedia.run(
      'wal-2', 'wallpaper', 'المصحف الشريف وسط ضياء الفجر',
      'https://images.unsplash.com/photo-1609599006353-e629aaabfeae?auto=format&fit=crop&w=1920&q=80', '',
      'خلفية دافئة تبرز المصحف الشريف بتفاصيل راقية تناسب جلسات التدبر والتلاوة.',
      '', 'quran', 1, '', '', '', null, now
    );
    insertMedia.run(
      'wal-3', 'wallpaper', 'سكينة الليل وأفق النجوم الهادئ',
      'https://images.unsplash.com/photo-1506703719100-a0f3a48c0f86?auto=format&fit=crop&w=1920&q=80', '',
      'أجواء طبيعية ساحرة خالية من المشتتات تعين على التركيز وحفظ كتاب الله.',
      '', 'ambient', 1, '', '', '', null, now
    );
  }

  // Check icons table
  const iconsCountStmt = db.prepare('SELECT COUNT(*) as count FROM icons');
  const iconsCount = (iconsCountStmt.get() as { count: number }).count;

  if (iconsCount === 0) {
    const insertIcon = db.prepare(`
      INSERT INTO icons (id, name, label, svg_code, category, created_at)
      VALUES (?, ?, ?, ?, ?, ?)
    `);
    const now = new Date().toISOString();

    insertIcon.run(
      'ico-1', 'AudioLines', 'موجات صوتية',
      '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 10v3"/><path d="M6 6v11"/><path d="M10 3v18"/><path d="M14 8v7"/><path d="M18 5v13"/><path d="M22 10v3"/></svg>',
      'services', now
    );
    insertIcon.run(
      'ico-2', 'Wand2', 'عصا سحرية وتنقية',
      '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m21.64 3.64-1.28-1.28a1.21 1.21 0 0 0-1.72 0L2.36 18.64a1.21 1.21 0 0 0 0 1.72l1.28 1.28a1.2 1.2 0 0 0 1.72 0L21.64 5.36a1.2 1.2 0 0 0 0-1.72Z"/><path d="m14 7 3 3"/><path d="M5 6v4"/><path d="M19 14v4"/><path d="M10 2v2"/><path d="M7 8H3"/><path d="M21 16h-4"/><path d="M11 3H9"/></svg>',
      'services', now
    );
    insertIcon.run(
      'ico-3', 'SlidersHorizontal', 'مكس وماستر',
      '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="21" x2="14" y1="4" y2="4"/><line x1="10" x2="3" y1="4" y2="4"/><line x1="21" x2="12" y1="12" y2="12"/><line x1="8" x2="3" y1="12" y2="12"/><line x1="21" x2="16" y1="20" y2="20"/><line x1="12" x2="3" y1="20" y2="20"/><line x1="14" x2="14" y1="2" y2="6"/><line x1="8" x2="8" y1="10" y2="14"/><line x1="16" x2="16" y1="18" y2="22"/></svg>',
      'services', now
    );
    insertIcon.run(
      'ico-4', 'Video', 'فيديو ومونتاج',
      '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5"/><rect x="2" y="6" width="14" height="12" rx="2"/></svg>',
      'services', now
    );
    insertIcon.run(
      'ico-5', 'BookOpen', 'المصحف وتلاوة',
      '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>',
      'services', now
    );
  }

  // Check portfolio table
  const portfolioCountStmt = db.prepare('SELECT COUNT(*) as count FROM portfolio');
  const portfolioCount = (portfolioCountStmt.get() as { count: number }).count;

  if (portfolioCount === 0) {
    const insertPortfolio = db.prepare(`
      INSERT INTO portfolio (id, title, category, type, desc, duration, tags, media_url, cover_image, created_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    const now = new Date().toISOString();

    insertPortfolio.run(
      '1', 'تلاوة سورة الرحمن', 'video', 'فيديو قرآني 4K',
      'مونتاج مرئي سينمائي مع هندسة صوتية دقيقة وتزامن الخط العثماني.',
      '03:45', JSON.stringify(["مكس وماستر", "رسم عثماني", "جودة 4K"]),
      'https://www.youtube.com/watch?v=sample1', '', now
    );
    insertPortfolio.run(
      '2', 'تنقية تسجيل نادر من الحرم', 'audio', 'هندسة صوتية وتنقية',
      'إزالة الضوضاء والترددات المشوشة مع إعادة بناء عمق الصوت الطبيعي.',
      '04:12', JSON.stringify(["إزالة ضوضاء", "صدى موزون", "32-bit Float"]),
      'https://actions.google.com/sounds/v1/water/rain_heavy.ogg', '', now
    );
    insertPortfolio.run(
      '3', 'مقطع ريلز - سورة الفجر', 'reels', 'شورتس وريلز',
      'فيديو عمودي سريع التأثير مصمم للمنصات الرقمية لزيادة الوصول والتفاعل.',
      '00:58', JSON.stringify(["Instagram", "TikTok", "تزامن سريع"]),
      'https://www.youtube.com/shorts/sample2', '', now
    );
    insertPortfolio.run(
      '4', 'ختمة القارئ - جزء عم كاملاً', 'khatma', 'مشروع ختمة',
      'إنتاج متكامل لصوتيات ومرئيات جزء عم بهوية بصرية موحدة وجودة استديو.',
      '45:00', JSON.stringify(["إنتاج كامل", "أرشفة", "هوية موحدة"]),
      '', '', now
    );
    insertPortfolio.run(
      '5', 'سورة الكهف بمقامات مختلفة', 'audio', 'مكس وماسترينج',
      'موازنة دقيقة بين طبقات الصوت والمقامات الصوتية بأجواء خاشعة ومهيبة.',
      '18:30', JSON.stringify(["مقامات", "ماسترينج", "ستيريو"]),
      '', '', now
    );
    insertPortfolio.run(
      '6', 'الآيات المكتوبة - سورة الملك', 'video', 'فيديو كلمات بالرسم العثماني',
      'عرض مريح للعين مع تحريك سلس للكلمات أثناء ترتيل القارئ.',
      '06:15', JSON.stringify(["خط عثماني", "تزامن حرفي", "خلفية هادئة"]),
      'https://www.youtube.com/watch?v=sample3', '', now
    );
  }

  // Check services table
  const servicesCountStmt = db.prepare('SELECT COUNT(*) as count FROM services');
  const servicesCount = (servicesCountStmt.get() as { count: number }).count;

  if (servicesCount === 0) {
    const insertService = db.prepare(`
      INSERT INTO services (id, title, description, icon, highlights, order_index)
      VALUES (?, ?, ?, ?, ?, ?)
    `);

    const services = [
      {
        id: "audio-engineering",
        title: "الهندسة الصوتية للقرآن الكريم",
        description: "معالجة احترافية لتسجيلات التلاوات بأعلى جودة.",
        icon: "AudioLines",
        highlights: [
          "معالجة متقدمة لطبقات الصوت وعمق التلاوة",
          "ضبط الصدى القرآني المناسب لنبرة القارئ ومقامه",
          "تصدير بجودة استديو عالية (WAV 24-bit / 48kHz)"
        ]
      },
      {
        id: "audio-cleanup",
        title: "تنقية الصوت وإزالة الضوضاء",
        description: "إزالة التشويش والضوضاء من التسجيلات للحصول على صوت نقي.",
        icon: "Wand2",
        highlights: [
          "إزالة التشويش وضوضاء التكييف وأصوات الهواء",
          "عزل الترددات الحادة وتنقية مخارج الحروف",
          "تحسين تسجيلات الهواتف والمايكات غير المجهزة"
        ]
      },
      {
        id: "mixing-mastering",
        title: "المكس والماستر للتلاوات",
        description: "توزيع مستويات الصوت وإضافة المؤثرات المناسبة لتلاوة خاشعة.",
        icon: "SlidersHorizontal",
        highlights: [
          "توازن دقيق بين مستويات التلاوة والصوت المحيط",
          "مواءمة مستويات الصوت مع معايير منصات البث (LUFS)",
          "إضفاء الدفء والخشوع على التلاوة"
        ]
      },
      {
        id: "quran-video-editing",
        title: "مونتاج فيديوهات القرآن الكريم",
        description: "إخراج مرئي احترافي يتماشى مع جودة التلاوة.",
        icon: "Video",
        highlights: [
          "إخراج مرئي سينمائي عالي الدقة (4K / 60fps)",
          "خلفيات بصرية هادئة ومتناسقة مع جو الآيات",
          "تنسيقات متعددة لليوتيوب، إنستغرام، وتيك توك"
        ]
      },
      {
        id: "ayah-videos",
        title: "فيديوهات الآيات المكتوبة",
        description: "تصميم فيديوهات تبرز الآيات مع التلاوة بشكل جمالي مريح.",
        icon: "Type",
        highlights: [
          "كتابة الآيات بالرسم العثماني المعتمد والمضبوط",
          "تزامن دقيق للكلمة مع صوت القارئ ثانية بثانية",
          "تأثيرات بصرية راقية ومريحة للعين"
        ]
      },
      {
        id: "branding",
        title: "تصميم هوية بصرية للقارئ",
        description: "تصميم هوية متكاملة لصفحات وقنوات القرّاء.",
        icon: "Palette",
        highlights: [
          "تصميم غلاف القناة والصورة الشخصية للقارئ",
          "قوالب صور مصغرة (Thumbnails) جذابة واحترافية",
          "شعار مخصص وبصمة بصرية مميزة لحساباتك"
        ]
      },
      {
        id: "channel-management",
        title: "تجهيز وإدارة قنوات القرآن",
        description: "إدارة المحتوى بشكل دوري واحترافي.",
        icon: "Youtube",
        highlights: [
          "جدولة ونشر المقاطع بانتظام واستراتيجية مدروسة",
          "تحسين محركات البحث للقرآن (SEO العناوين والكلمات المفتاحية)",
          "متابعة إحصائيات التفاعل ونمو القناة"
        ]
      },
      {
        id: "khatma-production",
        title: "إنتاج مشاريع الختمات",
        description: "إنتاج كامل لختمة القرآن الكريم صوتياً ومرئياً.",
        icon: "BookOpen",
        highlights: [
          "خطة إنتاج متكاملة لختمة المصحف الشريف",
          "هوية صوتية وبصرية موحدة لجميع الأجزاء والسور",
          "تسليم بنسخ كاملة جاهزة للمنصات الرقمية والتطبيقات"
        ]
      }
    ];

    services.forEach((s, idx) => {
      insertService.run(s.id, s.title, s.description, s.icon, JSON.stringify(s.highlights), idx);
    });
  }

  // Check packages table
  const packagesCountStmt = db.prepare('SELECT COUNT(*) as count FROM packages');
  const packagesCount = (packagesCountStmt.get() as { count: number }).count;

  if (packagesCount === 0) {
    const insertPackage = db.prepare(`
      INSERT INTO packages (
        id, name, price, currency, description, features, limitations, popular, cta, is_custom
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    const packages = [
      {
        id: "basic",
        name: "تنظيف الصوت",
        price: "99",
        currency: "ج.م",
        description: "الخيار الأمثل لتنقية التسجيلات الشخصية السريعة بجودة عالية.",
        features: [
          "إزالة الضوضاء والتشويش المحيط",
          "تحسين جودة الصوت الأساسية ونقاء مخارج الحروف",
          "إضافة صدى قرآني موزون (حسب الطلب)",
          "تسليم ملف صوتي عالي الدقة (WAV / MP3)",
        ],
        limitations: [
          "بحد أقصى 10 دقائق للتسجيل",
          "تعديل واحد مجاني شامل",
        ],
        popular: 0,
        cta: "طلب باقة تنظيف الصوت",
        isCustom: 0,
      },
      {
        id: "standard",
        name: "صوت + ريلز",
        price: "199",
        currency: "ج.م",
        description: "هندسة صوتية شاملة مع مونتاج فيديو قصير مخصص لمنصات التواصل.",
        features: [
          "تنقية وتحسين الصوت بأعلى دقة",
          "مكس وماسترينج للتلاوة بأجواء خاشعة",
          "فيديو ريلز عمودي بدقة 4K (1-2 دقيقة)",
          "تزامن دقيق لكتابة الآيات بالرسم العثماني",
          "جاهز فوراً للنشر على Reels, TikTok, Shorts",
        ],
        limitations: [
          "تعديلان مجانيان شاملان",
        ],
        popular: 1,
        cta: "طلب باقة صوت + ريلز",
        isCustom: 0,
      },
      {
        id: "pro",
        name: "Quiet Sound Pro",
        price: "يحدد حسب المشروع",
        currency: "",
        description: "المشاريع الكبرى، الختمات الكاملة، وإدارة القنوات الرسمية للقرّاء.",
        features: [
          "هندسة صوتية متقدمة متعددة الطبقات",
          "إنتاج ومونتاج فيديوهات سينمائية كاملة 4K",
          "تصميم هوية بصرية كاملة (لوجو، غلاف، صور مصغرة)",
          "إدارة وجدولة النشر على منصات التواصل",
          "دعم واستشارات فنية مستمرة على مدار الساعة",
        ],
        limitations: [
          "تعديلات مفتوحة حتى الرضا التام",
        ],
        popular: 0,
        cta: "طلب استشارة أو باقة Pro",
        isCustom: 1,
      },
    ];

    packages.forEach((p) => {
      insertPackage.run(
        p.id, p.name, p.price, p.currency, p.description,
        JSON.stringify(p.features), JSON.stringify(p.limitations),
        p.popular, p.cta, p.isCustom
      );
    });
  }

  // Check admin_users table
  const adminCountStmt = db.prepare('SELECT COUNT(*) as count FROM admin_users');
  const adminCount = (adminCountStmt.get() as { count: number }).count;

  if (adminCount === 0) {
    const defaultUser = process.env.ADMIN_USERNAME || 'Khelad@attia';
    const defaultPass = process.env.ADMIN_PASSWORD || '123456';
    const { hash, salt } = hashPassword(defaultPass);
    const now = new Date().toISOString();

    const insertAdmin = db.prepare(`
      INSERT INTO admin_users (username, password_hash, salt, updated_at)
      VALUES (?, ?, ?, ?)
    `);
    insertAdmin.run(defaultUser, hash, salt, now);
  }

  // Check users table
  const usersCountStmt = db.prepare('SELECT COUNT(*) as count FROM users');
  const usersCount = (usersCountStmt.get() as { count: number }).count;

  if (usersCount === 0) {
    const now = new Date().toISOString();
    const insertUser = db.prepare(`
      INSERT INTO users (id, name, email, password_hash, salt, role, phone, created_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `);

    // 1. Admin
    const { hash: adminHash, salt: adminSalt } = hashPassword('123456');
    insertUser.run('usr-admin', 'خالد عطية (مدير الاستديو)', 'Khelad@attia', adminHash, adminSalt, 'admin', '+201208046005', now);

    // 2. Demo Customer
    const { hash: userHash, salt: userSalt } = hashPassword('123456');
    insertUser.run('usr-demo-client', 'أحمد القارئ', 'reader@example.com', userHash, userSalt, 'user', '+201122334455', now);
  }
}
