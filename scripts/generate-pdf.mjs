import { jsPDF } from 'jspdf';
import fs from 'node:fs';
import path from 'node:path';

function createGuidePdf() {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();

  // Colors
  const primaryGreen = [16, 185, 129]; // Emerald 500
  const darkSlate = [15, 23, 42];     // Slate 900
  const lightBg = [248, 250, 252];     // Slate 50
  const borderGray = [226, 232, 240];  // Slate 200
  const accentGold = [217, 119, 6];    // Amber 600
  const mutedText = [100, 116, 139];   // Slate 500

  // ==================== PAGE 1 ==================== //

  // Top header banner background
  doc.setFillColor(16, 185, 129);
  doc.rect(0, 0, pageWidth, 28, 'F');

  // Header Title
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(16);
  doc.text('MAJD QURAN STUDIO - DATABASE & SECURITY GUIDE', 14, 12);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.text('Official Content Management System, Protected Access & Step-by-Step Media Guide', 14, 20);

  // Status badge
  doc.setFillColor(255, 255, 255);
  doc.roundedRect(pageWidth - 62, 8, 48, 12, 2, 2, 'F');
  doc.setTextColor(16, 185, 129);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.text('v1.1 - Secure Auth Enabled', pageWidth - 60, 15.5);

  // System Overview Box
  doc.setFillColor(...lightBg);
  doc.setDrawColor(...borderGray);
  doc.roundedRect(14, 33, pageWidth - 28, 26, 3, 3, 'FD');

  doc.setTextColor(...darkSlate);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.text('AUTHENTICATION & SYSTEM SPECIFICATIONS', 20, 40);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(...mutedText);
  doc.text('Database Engine: Node.js Built-in SQLite (WAL Mode)', 20, 46);
  doc.text('Database File: data/studio.sqlite (Single file, instant backups)', 20, 51);
  doc.text('Login Gateway: http://localhost:3000/login (Dual: User & Admin)', 20, 56);
  doc.text('Admin Username: Khelad@attia', pageWidth / 2 + 5, 46);
  doc.text('Admin Password: 123456 (Changeable via Admin UI)', pageWidth / 2 + 5, 51);
  doc.text('Customer Portal: /my-account (Registration & Service Requests)', pageWidth / 2 + 5, 56);

  // Section 1: Authentication & Access Control Flowchart
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.setTextColor(...darkSlate);
  doc.text('1. DUAL AUTHENTICATION & ACCESS CONTROL FLOWCHART', 14, 67);

  const authSteps = [
    { num: 'A', title: 'Unified /login Page', desc: 'Select between Customer Account or Studio Admin tab.' },
    { num: 'B', title: 'Customer Sign In/Up', desc: 'Customers register or login -> redirected to /my-account.' },
    { num: 'C', title: 'Admin Login', desc: 'Login as Khelad@attia / 123456 -> redirected to /admin.' },
    { num: 'D', title: 'Role-Based Guard', desc: 'Middleware guards /admin (Admin only) & /my-account.' }
  ];

  const authBoxW = 42;
  const authBoxH = 17;
  const authStartX = 14;
  const authGap = 4;

  authSteps.forEach((st, idx) => {
    const x = authStartX + idx * (authBoxW + authGap);
    const y = 72;

    doc.setFillColor(255, 255, 255);
    doc.setDrawColor(...primaryGreen);
    doc.roundedRect(x, y, authBoxW, authBoxH, 2, 2, 'FD');

    doc.setFillColor(...primaryGreen);
    doc.roundedRect(x + 2, y + 2, 7, 5, 1, 1, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(6.5);
    doc.setFont('helvetica', 'bold');
    doc.text(st.num, x + 4, y + 5.5);

    doc.setTextColor(...darkSlate);
    doc.setFontSize(7.5);
    doc.setFont('helvetica', 'bold');
    doc.text(st.title, x + 11, y + 5.5);

    doc.setTextColor(...mutedText);
    doc.setFontSize(6.5);
    doc.setFont('helvetica', 'normal');
    doc.text(st.desc, x + 3, y + 10, { maxWidth: authBoxW - 6 });

    if (idx < authSteps.length - 1) {
      doc.setDrawColor(...primaryGreen);
      doc.setLineWidth(0.8);
      doc.line(x + authBoxW + 0.5, y + authBoxH / 2, x + authBoxW + authGap - 0.5, y + authBoxH / 2);
    }
  });

  // Section 2: Flowchart for Videos & Reels
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.setTextColor(...darkSlate);
  doc.text('2. HOW TO ADD & UPDATE VIDEOS / REELS', 14, 98);

  const videoSteps = [
    { title: 'A. Choose Source Type', detail: 'YouTube link (watch?v=...), YouTube Shorts URL, or local asset placed in public/videos/ (e.g. /videos/my.mp4).' },
    { title: 'B. Navigate to /admin', detail: 'Open Admin panel and select the "Videos & Reels" tab from top menu.' },
    { title: 'C. Fill Video Form', detail: 'Enter Title, URL or asset path, Category (Horizontal 16:9 or Vertical 9:16 Reels), Reciter, and Surah.' },
    { title: 'D. Save to Database', detail: 'Click "Save Video". Item is written directly into media table in SQLite.' },
    { title: 'E. Instant Playback', detail: 'Customers can now watch it directly on the website inside the built-in Studio Cinema Player!' }
  ];

  let currentY = 104;
  videoSteps.forEach((st, i) => {
    doc.setFillColor(...lightBg);
    doc.setDrawColor(...borderGray);
    doc.roundedRect(14, currentY, pageWidth - 28, 11, 2, 2, 'FD');

    doc.setFillColor(239, 68, 68); // Red
    doc.roundedRect(17, currentY + 2, 7, 7, 1.5, 1.5, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(7);
    doc.setFont('helvetica', 'bold');
    doc.text(String(i + 1), 19.5, currentY + 6.5);

    doc.setTextColor(...darkSlate);
    doc.setFontSize(8);
    doc.setFont('helvetica', 'bold');
    doc.text(st.title, 28, currentY + 5);

    doc.setTextColor(...mutedText);
    doc.setFontSize(7);
    doc.setFont('helvetica', 'normal');
    doc.text(st.detail, 28, currentY + 9);

    currentY += 13.5;
  });

  // Section 3: Flowchart for Sound & Audio Tracks
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.setTextColor(...darkSlate);
  doc.text('3. HOW TO ADD & UPDATE SOUND & AUDIO TRACKS', 14, currentY + 3);

  const soundSteps = [
    { title: 'A. Prepare Audio File', detail: 'Ensure audio file is in MP3, WAV, or OGG format hosted online or in /public/audio/.' },
    { title: 'B. Navigate to Sounds Tab', detail: 'In /admin, click on the "Sounds & Audio" tab.' },
    { title: 'C. Enter Audio Details', detail: 'Fill Title, Audio URL, Reciter name, Surah, Duration in seconds, and Raw URL for comparison.' },
    { title: 'D. Save & Preview', detail: 'Click "Save Sound". You can play it instantly inside Admin and in the Studio Audio Console!' }
  ];

  currentY += 8;
  soundSteps.forEach((st, i) => {
    doc.setFillColor(...lightBg);
    doc.setDrawColor(...borderGray);
    doc.roundedRect(14, currentY, pageWidth - 28, 11, 2, 2, 'FD');

    doc.setFillColor(...accentGold); // Amber
    doc.roundedRect(17, currentY + 2, 7, 7, 1.5, 1.5, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(7);
    doc.setFont('helvetica', 'bold');
    doc.text(String(i + 1), 19.5, currentY + 6.5);

    doc.setTextColor(...darkSlate);
    doc.setFontSize(8);
    doc.setFont('helvetica', 'bold');
    doc.text(st.title, 28, currentY + 5);

    doc.setTextColor(...mutedText);
    doc.setFontSize(7);
    doc.setFont('helvetica', 'normal');
    doc.text(st.detail, 28, currentY + 9);

    currentY += 13.5;
  });

  // Footer of page 1
  doc.setTextColor(...mutedText);
  doc.setFontSize(7.5);
  doc.text('Majd Quran Studio • Single-Admin Manual • Page 1 of 2', pageWidth / 2, pageHeight - 6, { align: 'center' });

  // ==================== PAGE 2 ==================== //
  doc.addPage();

  // Top subheader
  doc.setFillColor(...primaryGreen);
  doc.rect(0, 0, pageWidth, 16, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.text('WALLPAPERS, SVG ICONS & CREDENTIALS MANAGEMENT', 14, 10.5);

  // Section 4: Wallpapers Flowchart
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.setTextColor(...darkSlate);
  doc.text('4. HOW TO ADD WALLPAPER BACKGROUNDS', 14, 25);

  const wallpaperSteps = [
    { title: 'A. Select High-Resolution Photo', detail: 'Choose a peaceful photo (Mosque, Quran, Starry night, Nature) at 1920x1080 resolution.' },
    { title: 'B. Open Wallpapers Tab in /admin', detail: 'Paste image URL into the form. Live thumbnail preview appears automatically to confirm.' },
    { title: 'C. Categorize and Save', detail: 'Select category (mosque / quran / ambient / nature), add title, and click Save.' },
    { title: 'D. Instant Availability', detail: 'Visitors on the "Study With Me" (/study-with-me) page can now select this wallpaper as atmosphere!' }
  ];

  currentY = 31;
  wallpaperSteps.forEach((st, i) => {
    doc.setFillColor(...lightBg);
    doc.setDrawColor(...borderGray);
    doc.roundedRect(14, currentY, pageWidth - 28, 11, 2, 2, 'FD');

    doc.setFillColor(16, 185, 129); // Emerald
    doc.roundedRect(17, currentY + 2, 7, 7, 1.5, 1.5, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(7);
    doc.setFont('helvetica', 'bold');
    doc.text(String(i + 1), 19.5, currentY + 6.5);

    doc.setTextColor(...darkSlate);
    doc.setFontSize(8);
    doc.setFont('helvetica', 'bold');
    doc.text(st.title, 28, currentY + 5);

    doc.setTextColor(...mutedText);
    doc.setFontSize(7);
    doc.setFont('helvetica', 'normal');
    doc.text(st.detail, 28, currentY + 9);

    currentY += 13.5;
  });

  // Section 5: SVG Icons Flowchart
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.setTextColor(...darkSlate);
  doc.text('5. HOW TO ADD & REGISTER CUSTOM SVG ICONS', 14, currentY + 3);

  const iconSteps = [
    { title: 'A. Copy Raw SVG Code', detail: 'Copy <svg>...</svg> markup from Lucide Icons, Figma, or any SVG vector library.' },
    { title: 'B. Open SVG Icons Tab in /admin', detail: 'Paste the SVG string, assign a Unique ID (e.g. QuranBookmark) and an Arabic label.' },
    { title: 'C. Live SVG Preview Verification', detail: 'Inspect the real-time rendered icon box to ensure correct viewBox and strokes.' },
    { title: 'D. Save Icon', detail: 'Click Save Icon. The SVG is safely stored in the icons table and ready to be used or copied.' }
  ];

  currentY += 8;
  iconSteps.forEach((st, i) => {
    doc.setFillColor(...lightBg);
    doc.setDrawColor(...borderGray);
    doc.roundedRect(14, currentY, pageWidth - 28, 11, 2, 2, 'FD');

    doc.setFillColor(147, 51, 234); // Purple
    doc.roundedRect(17, currentY + 2, 7, 7, 1.5, 1.5, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(7);
    doc.setFont('helvetica', 'bold');
    doc.text(String(i + 1), 19.5, currentY + 6.5);

    doc.setTextColor(...darkSlate);
    doc.setFontSize(8);
    doc.setFont('helvetica', 'bold');
    doc.text(st.title, 28, currentY + 5);

    doc.setTextColor(...mutedText);
    doc.setFontSize(7);
    doc.setFont('helvetica', 'normal');
    doc.text(st.detail, 28, currentY + 9);

    currentY += 13.5;
  });

  // Section 6: Security & Credentials Management
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.setTextColor(...darkSlate);
  doc.text('6. PASSWORD CHANGES & BACKUP INSTRUCTIONS', 14, currentY + 3);

  currentY += 8;
  doc.setFillColor(...lightBg);
  doc.setDrawColor(...borderGray);
  doc.roundedRect(14, currentY, pageWidth - 28, 48, 3, 3, 'FD');

  const notes = [
    '• Changing Your Password: In /admin, click "كلمة المرور" in top bar, enter current & new password.',
    '• Single-Admin Lock: Only one user exists. All /admin routes and POST/PUT/DELETE APIs are locked.',
    '• Logout: Click "خروج" in the top bar to immediately invalidate your session.',
    '• Backup Procedure: Simply copy "data/studio.sqlite" to your secure backup drive or cloud.',
    '• Emergency Password Reset: Modify ADMIN_PASSWORD in environment or reset admin_users table in SQLite.',
    '• Zero External Dependents: Everything runs locally on your Node.js server with zero cloud expenses.'
  ];

  let noteY = currentY + 6.5;
  notes.forEach((note) => {
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor(...darkSlate);
    doc.text(note, 20, noteY);
    noteY += 6.5;
  });

  // Footer of page 2
  doc.setTextColor(...mutedText);
  doc.setFontSize(7.5);
  doc.text('Majd Quran Studio • Single-Admin Manual • Page 2 of 2 • Protected with PBKDF2 & SQLite', pageWidth / 2, pageHeight - 6, { align: 'center' });

  // Save PDF to public/ and project root
  const pdfBuffer = Buffer.from(doc.output('arraybuffer'));
  
  const rootPath = path.join(process.cwd(), 'DATABASE_MANAGEMENT_GUIDE.pdf');
  fs.writeFileSync(rootPath, pdfBuffer);

  const publicDir = path.join(process.cwd(), 'public');
  if (!fs.existsSync(publicDir)) {
    fs.mkdirSync(publicDir, { recursive: true });
  }
  const publicPath = path.join(publicDir, 'DATABASE_MANAGEMENT_GUIDE.pdf');
  fs.writeFileSync(publicPath, pdfBuffer);

  console.log(`PDF successfully created at:\n- ${rootPath}\n- ${publicPath}`);
}

createGuidePdf();
