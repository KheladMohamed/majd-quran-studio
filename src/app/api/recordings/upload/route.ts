import { NextResponse } from "next/server";
import { verifySessionToken } from "@/lib/auth";
import { cookies } from "next/headers";
import { getDatabase } from "@/lib/db/setup";
import crypto from "node:crypto";
import path from "node:path";
import fs from "node:fs/promises";
import { existsSync } from "node:fs";

// To handle file uploads, we need Node.js file system
// Next.js App Router API handles FormData well
export async function POST(req: Request) {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get("session_token")?.value;

    if (!token) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const session = await verifySessionToken(token);
    if (!session || !session.valid || !session.username) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const formData = await req.formData();
    const file = formData.get("file") as File;
    const title = formData.get("title") as string;
    const surah = formData.get("surah") as string;
    const notes = formData.get("notes") as string;

    if (!file || !title) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const validTypes = ["audio/mpeg", "audio/wav", "audio/x-m4a", "audio/mp4", "audio/m4a"];
    const fileExtension = file.name.split('.').pop()?.toLowerCase() || '';
    const isValidExtension = ["mp3", "wav", "m4a"].includes(fileExtension);

    if (!validTypes.includes(file.type) && !isValidExtension) {
      return NextResponse.json({ error: "Invalid file format. Only MP3, WAV, M4A allowed." }, { status: 400 });
    }

    if (file.size > 150 * 1024 * 1024) {
      return NextResponse.json({ error: "File size exceeds 150MB limit." }, { status: 400 });
    }

    const db = getDatabase();
    const now = new Date().toISOString();
    
    // Secure storage path (not in public directory)
    const uploadsDir = path.join(process.cwd(), "data", "uploads", session.username);
    if (!existsSync(uploadsDir)) {
      await fs.mkdir(uploadsDir, { recursive: true });
    }

    const uniqueFilename = `${crypto.randomBytes(16).toString("hex")}.${fileExtension}`;
    const filePath = path.join(uploadsDir, uniqueFilename);
    const relativePath = path.join("uploads", session.username, uniqueFilename);

    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    
    await fs.writeFile(filePath, buffer);

    // Database Inserts
    const recordingId = `rec-${crypto.randomBytes(8).toString("hex")}`;
    const fileId = `file-${crypto.randomBytes(8).toString("hex")}`;

    db.exec('BEGIN TRANSACTION');

    const insertRecording = db.prepare(`
      INSERT INTO recordings (id, user_id, title, surah, status, notes, admin_notes, created_at, updated_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    insertRecording.run(recordingId, session.username, title, surah || null, "pending", notes || null, null, now, now);

    const insertFile = db.prepare(`
      INSERT INTO recording_files (id, recording_id, file_type, file_name, file_path, file_size, mime_type, uploaded_by, created_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    insertFile.run(fileId, recordingId, "original", file.name, relativePath, file.size, file.type, session.username, now);

    const insertLog = db.prepare(`
      INSERT INTO activity_logs (id, user_id, action, details, created_at)
      VALUES (?, ?, ?, ?, ?)
    `);
    insertLog.run(`log-${crypto.randomBytes(8).toString("hex")}`, session.username, "UPLOAD_RECORDING", `Uploaded ${file.name} for project ${title}`, now);

    db.exec('COMMIT');

    return NextResponse.json({ success: true, recordingId });

  } catch (error: any) {
    console.error("Upload error:", error);
    try {
      getDatabase().exec('ROLLBACK');
    } catch {}
    return NextResponse.json({ error: "Internal server error during upload" }, { status: 500 });
  }
}
