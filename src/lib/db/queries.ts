import { getDatabase } from './setup';
import { MediaItem, IconItem, PortfolioItem, ServiceItem, PackageItem, MediaType } from './types';

// ================= MEDIA QUERIES ================= //

interface MediaRow {
  id: string;
  type: string;
  title: string;
  url: string;
  embed_url: string | null;
  description: string | null;
  duration: string | null;
  category: string | null;
  is_featured: number;
  reciter: string | null;
  surah: string | null;
  raw_url: string | null;
  cover_image: string | null;
  extra_data: string | null;
  created_at: string;
}

export function extractYouTubeId(url: string): string | null {
  if (!url) return null;
  const trimmed = url.trim();
  const shortsMatch = trimmed.match(/(?:youtube\.com\/shorts\/)([\w-]+)/i);
  if (shortsMatch) return shortsMatch[1];
  const ytMatch = trimmed.match(/(?:youtube\.com\/(?:watch\?v=|embed\/)|youtu\.be\/)([\w-]+)/i);
  if (ytMatch) return ytMatch[1];
  return null;
}

export function computeThumbnail(url: string, custom?: string): string {
  if (custom && custom.trim()) return custom.trim();
  const ytId = extractYouTubeId(url);
  if (ytId) {
    return `https://img.youtube.com/vi/${ytId}/hqdefault.jpg`;
  }
  return '';
}

function mapMediaRow(row: MediaRow): MediaItem {
  return {
    id: row.id,
    type: row.type as MediaType,
    title: row.title,
    url: row.url,
    embedUrl: row.embed_url || undefined,
    description: row.description || undefined,
    duration: row.duration || undefined,
    category: row.category || undefined,
    isFeatured: Boolean(row.is_featured),
    reciter: row.reciter || undefined,
    surah: row.surah || undefined,
    rawUrl: row.raw_url || undefined,
    coverImage: row.cover_image || undefined,
    extraData: row.extra_data || undefined,
    createdAt: row.created_at,
  };
}

export function getAllMedia(type?: MediaType): MediaItem[] {
  const db = getDatabase();
  let rows: MediaRow[];
  if (type) {
    const stmt = db.prepare('SELECT * FROM media WHERE type = ? ORDER BY created_at DESC');
    rows = stmt.all(type) as unknown as MediaRow[];
  } else {
    const stmt = db.prepare('SELECT * FROM media ORDER BY created_at DESC');
    rows = stmt.all() as unknown as MediaRow[];
  }
  return rows.map(mapMediaRow);
}

export function getMediaById(id: string): MediaItem | null {
  const db = getDatabase();
  const stmt = db.prepare('SELECT * FROM media WHERE id = ?');
  const row = stmt.get(id) as unknown as MediaRow | undefined;
  return row ? mapMediaRow(row) : null;
}

export function createMedia(item: Omit<MediaItem, 'createdAt' | 'id'> & { id?: string }): MediaItem {
  const db = getDatabase();
  const id = item.id || `med-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`;
  const createdAt = new Date().toISOString();
  const coverImage = computeThumbnail(item.url, item.coverImage);

  const stmt = db.prepare(`
    INSERT INTO media (
      id, type, title, url, embed_url, description, duration, category, 
      is_featured, reciter, surah, raw_url, cover_image, extra_data, created_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  stmt.run(
    id,
    item.type,
    item.title,
    item.url,
    item.embedUrl || null,
    item.description || null,
    item.duration || null,
    item.category || null,
    item.isFeatured ? 1 : 0,
    item.reciter || null,
    item.surah || null,
    item.rawUrl || null,
    coverImage || null,
    item.extraData || null,
    createdAt
  );

  // If this is a video or reel, ALSO automatically sync into the portfolio!
  if (item.type === 'video') {
    const isReel = item.category === 'reels' || item.url.includes('/shorts/');
    const cat = isReel ? 'reels' : 'video';
    const pType = isReel ? 'شورتس وريلز' : 'فيديو قرآني 4K';
    const desc = item.description || (item.reciter ? `تلاوة بصوت ${item.reciter}` : 'مونتاج مرئي سينمائي للقرآن الكريم');
    const tags = isReel ? ['ريلز', 'Instagram', 'TikTok'] : ['مونتاج قرآني', 'رسم عثماني', 'جودة 4K'];

    try {
      const checkPort = db.prepare('SELECT id FROM portfolio WHERE media_url = ?').get(item.url);
      if (!checkPort) {
        const portStmt = db.prepare(`
          INSERT INTO portfolio (id, title, category, type, desc, duration, tags, media_url, cover_image, created_at)
          VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        `);
        portStmt.run(
          `port-${id}`,
          item.title,
          cat,
          pType,
          desc,
          item.duration || '03:00',
          JSON.stringify(tags),
          item.url,
          coverImage || null,
          createdAt
        );
      }
    } catch {}
  }

  return {
    ...item,
    coverImage: coverImage || undefined,
    id,
    createdAt,
  };
}

export function updateMedia(id: string, updates: Partial<MediaItem>): MediaItem | null {
  const db = getDatabase();
  const existing = getMediaById(id);
  if (!existing) return null;

  const merged: MediaItem = { ...existing, ...updates };
  const coverImage = computeThumbnail(merged.url, merged.coverImage);

  const stmt = db.prepare(`
    UPDATE media SET
      type = ?,
      title = ?,
      url = ?,
      embed_url = ?,
      description = ?,
      duration = ?,
      category = ?,
      is_featured = ?,
      reciter = ?,
      surah = ?,
      raw_url = ?,
      cover_image = ?,
      extra_data = ?
    WHERE id = ?
  `);

  stmt.run(
    merged.type,
    merged.title,
    merged.url,
    merged.embedUrl || null,
    merged.description || null,
    merged.duration || null,
    merged.category || null,
    merged.isFeatured ? 1 : 0,
    merged.reciter || null,
    merged.surah || null,
    merged.rawUrl || null,
    coverImage || null,
    merged.extraData || null,
    id
  );

  // Sync to portfolio if existing portfolio entry
  if (merged.type === 'video') {
    try {
      db.prepare(`
        UPDATE portfolio SET
          title = ?,
          media_url = ?,
          cover_image = ?
        WHERE media_url = ? OR id = ?
      `).run(merged.title, merged.url, coverImage || null, existing.url, `port-${id}`);
    } catch {}
  }

  return { ...merged, coverImage: coverImage || undefined };
}

export function deleteMedia(id: string): boolean {
  const db = getDatabase();
  const existing = getMediaById(id);
  if (existing) {
    try {
      db.prepare('DELETE FROM portfolio WHERE media_url = ? OR id = ?').run(existing.url, `port-${id}`);
    } catch {}
  }
  const stmt = db.prepare('DELETE FROM media WHERE id = ?');
  stmt.run(id);
  return true;
}

// ================= ICONS QUERIES ================= //

interface IconRow {
  id: string;
  name: string;
  label: string;
  svg_code: string;
  category: string;
  created_at: string;
}

function mapIconRow(row: IconRow): IconItem {
  return {
    id: row.id,
    name: row.name,
    label: row.label,
    svgCode: row.svg_code,
    category: row.category,
    createdAt: row.created_at,
  };
}

export function getAllIcons(category?: string): IconItem[] {
  const db = getDatabase();
  let rows: IconRow[];
  if (category) {
    const stmt = db.prepare('SELECT * FROM icons WHERE category = ? ORDER BY name ASC');
    rows = stmt.all(category) as unknown as IconRow[];
  } else {
    const stmt = db.prepare('SELECT * FROM icons ORDER BY name ASC');
    rows = stmt.all() as unknown as IconRow[];
  }
  return rows.map(mapIconRow);
}

export function getIconByName(name: string): IconItem | null {
  const db = getDatabase();
  const stmt = db.prepare('SELECT * FROM icons WHERE name = ?');
  const row = stmt.get(name) as unknown as IconRow | undefined;
  return row ? mapIconRow(row) : null;
}

export function createIcon(item: Omit<IconItem, 'createdAt' | 'id'> & { id?: string }): IconItem {
  const db = getDatabase();
  const id = item.id || `ico-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`;
  const createdAt = new Date().toISOString();

  const stmt = db.prepare(`
    INSERT INTO icons (id, name, label, svg_code, category, created_at)
    VALUES (?, ?, ?, ?, ?, ?)
  `);

  stmt.run(id, item.name, item.label, item.svgCode, item.category, createdAt);

  return {
    ...item,
    id,
    createdAt,
  };
}

export function updateIcon(id: string, updates: Partial<IconItem>): IconItem | null {
  const db = getDatabase();
  const stmtCheck = db.prepare('SELECT * FROM icons WHERE id = ?');
  const existing = stmtCheck.get(id) as unknown as IconRow | undefined;
  if (!existing) return null;

  const merged = { ...mapIconRow(existing), ...updates };

  const stmt = db.prepare(`
    UPDATE icons SET
      name = ?,
      label = ?,
      svg_code = ?,
      category = ?
    WHERE id = ?
  `);

  stmt.run(merged.name, merged.label, merged.svgCode, merged.category, id);
  return merged;
}

export function deleteIcon(id: string): boolean {
  const db = getDatabase();
  const stmt = db.prepare('DELETE FROM icons WHERE id = ?');
  stmt.run(id);
  return true;
}

// ================= PORTFOLIO QUERIES ================= //

interface PortfolioRow {
  id: string;
  title: string;
  category: string;
  type: string;
  desc: string;
  duration: string;
  tags: string;
  media_url: string | null;
  cover_image: string | null;
  created_at: string;
}

function mapPortfolioRow(row: PortfolioRow): PortfolioItem {
  let parsedTags: string[] = [];
  try {
    parsedTags = JSON.parse(row.tags);
  } catch {
    parsedTags = row.tags.split(',').map((t) => t.trim());
  }

  return {
    id: row.id,
    title: row.title,
    category: row.category as 'video' | 'audio' | 'reels' | 'khatma',
    type: row.type,
    desc: row.desc,
    duration: row.duration,
    tags: parsedTags,
    mediaUrl: row.media_url || undefined,
    coverImage: row.cover_image || undefined,
    createdAt: row.created_at,
  };
}

export function getAllPortfolio(category?: string): PortfolioItem[] {
  const db = getDatabase();
  let rows: PortfolioRow[];
  if (category && category !== 'all') {
    const stmt = db.prepare('SELECT * FROM portfolio WHERE category = ? ORDER BY id ASC');
    rows = stmt.all(category) as unknown as PortfolioRow[];
  } else {
    const stmt = db.prepare('SELECT * FROM portfolio ORDER BY id ASC');
    rows = stmt.all() as unknown as PortfolioRow[];
  }
  return rows.map(mapPortfolioRow);
}

export function getPortfolioById(id: string): PortfolioItem | null {
  const db = getDatabase();
  const stmt = db.prepare('SELECT * FROM portfolio WHERE id = ?');
  const row = stmt.get(id) as unknown as PortfolioRow | undefined;
  return row ? mapPortfolioRow(row) : null;
}

export function createPortfolio(item: Omit<PortfolioItem, 'createdAt' | 'id'> & { id?: string }): PortfolioItem {
  const db = getDatabase();
  const id = item.id || `port-${Date.now()}`;
  const createdAt = new Date().toISOString();

  const stmt = db.prepare(`
    INSERT INTO portfolio (id, title, category, type, desc, duration, tags, media_url, cover_image, created_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  stmt.run(
    id,
    item.title,
    item.category,
    item.type,
    item.desc,
    item.duration,
    JSON.stringify(item.tags || []),
    item.mediaUrl || null,
    item.coverImage || null,
    createdAt
  );

  return {
    ...item,
    id,
    createdAt,
  };
}

export function updatePortfolio(id: string, updates: Partial<PortfolioItem>): PortfolioItem | null {
  const db = getDatabase();
  const existing = getPortfolioById(id);
  if (!existing) return null;

  const merged = { ...existing, ...updates };

  const stmt = db.prepare(`
    UPDATE portfolio SET
      title = ?,
      category = ?,
      type = ?,
      desc = ?,
      duration = ?,
      tags = ?,
      media_url = ?,
      cover_image = ?
    WHERE id = ?
  `);

  stmt.run(
    merged.title,
    merged.category,
    merged.type,
    merged.desc,
    merged.duration,
    JSON.stringify(merged.tags || []),
    merged.mediaUrl || null,
    merged.coverImage || null,
    id
  );

  return merged;
}

export function deletePortfolio(id: string): boolean {
  const db = getDatabase();
  const stmt = db.prepare('DELETE FROM portfolio WHERE id = ?');
  stmt.run(id);
  return true;
}

// ================= SERVICES & PACKAGES QUERIES ================= //

interface ServiceRow {
  id: string;
  title: string;
  description: string;
  icon: string;
  highlights: string;
  order_index: number;
}

function mapServiceRow(row: ServiceRow): ServiceItem {
  let highlights: string[] = [];
  try {
    highlights = JSON.parse(row.highlights);
  } catch {
    highlights = [];
  }
  return {
    id: row.id,
    title: row.title,
    description: row.description,
    icon: row.icon,
    highlights,
    orderIndex: row.order_index,
  };
}

export function getAllServices(): ServiceItem[] {
  const db = getDatabase();
  const stmt = db.prepare('SELECT * FROM services ORDER BY order_index ASC');
  const rows = stmt.all() as unknown as ServiceRow[];
  return rows.map(mapServiceRow);
}

interface PackageRow {
  id: string;
  name: string;
  price: string;
  currency: string;
  description: string;
  features: string;
  limitations: string;
  popular: number;
  cta: string;
  is_custom: number;
}

function mapPackageRow(row: PackageRow): PackageItem {
  let features: string[] = [];
  let limitations: string[] = [];
  try {
    features = JSON.parse(row.features);
  } catch {
    features = [];
  }
  try {
    limitations = JSON.parse(row.limitations);
  } catch {
    limitations = [];
  }

  return {
    id: row.id,
    name: row.name,
    price: row.price,
    currency: row.currency,
    description: row.description,
    features,
    limitations,
    popular: Boolean(row.popular),
    cta: row.cta,
    isCustom: Boolean(row.is_custom),
  };
}

export function getAllPackages(): PackageItem[] {
  const db = getDatabase();
  const stmt = db.prepare('SELECT * FROM packages');
  const rows = stmt.all() as unknown as PackageRow[];
  return rows.map(mapPackageRow);
}

// ================= ADMIN USER QUERIES ================= //

export interface AdminUserRecord {
  username: string;
  passwordHash: string;
  salt: string;
  updatedAt: string;
}

interface AdminUserRow {
  username: string;
  password_hash: string;
  salt: string;
  updated_at: string;
}

export function getAdminUser(username: string): AdminUserRecord | null {
  const db = getDatabase();
  const stmt = db.prepare('SELECT * FROM admin_users WHERE username = ?');
  const row = stmt.get(username) as unknown as AdminUserRow | undefined;
  if (!row) return null;
  return {
    username: row.username,
    passwordHash: row.password_hash,
    salt: row.salt,
    updatedAt: row.updated_at,
  };
}

export function updateAdminPassword(username: string, passwordHash: string, salt: string): boolean {
  const db = getDatabase();
  const now = new Date().toISOString();
  const stmt = db.prepare(`
    UPDATE admin_users SET
      password_hash = ?,
      salt = ?,
      updated_at = ?
    WHERE username = ?
  `);
  stmt.run(passwordHash, salt, now, username);
  return true;
}

// ================= USERS TABLE QUERIES (CUSTOMER & ADMIN) ================= //

export interface UserRecord {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
  salt: string;
  role: 'user' | 'admin';
  phone?: string;
  createdAt: string;
}

interface UserRow {
  id: string;
  name: string;
  email: string;
  password_hash: string;
  salt: string;
  role: string;
  phone: string | null;
  created_at: string;
}

function mapUserRow(row: UserRow): UserRecord {
  return {
    id: row.id,
    name: row.name,
    email: row.email,
    passwordHash: row.password_hash,
    salt: row.salt,
    role: (row.role === 'admin' ? 'admin' : 'user'),
    phone: row.phone || undefined,
    createdAt: row.created_at,
  };
}

export function findUserByEmail(email: string): UserRecord | null {
  const db = getDatabase();
  const stmt = db.prepare('SELECT * FROM users WHERE LOWER(email) = LOWER(?)');
  const row = stmt.get(email.trim()) as unknown as UserRow | undefined;
  return row ? mapUserRow(row) : null;
}

export function findUserById(id: string): UserRecord | null {
  const db = getDatabase();
  const stmt = db.prepare('SELECT * FROM users WHERE id = ?');
  const row = stmt.get(id) as unknown as UserRow | undefined;
  return row ? mapUserRow(row) : null;
}

export function updateUserProfile(id: string, name: string, phone?: string): UserRecord | null {
  const db = getDatabase();
  const result = db.prepare(`
    UPDATE users
    SET name = ?, phone = ?
    WHERE id = ? AND role = 'user'
  `).run(name.trim(), phone?.trim() || null, id);

  return result.changes > 0 ? findUserById(id) : null;
}

export function createUser(data: {
  name: string;
  email: string;
  passwordHash: string;
  salt: string;
  role?: 'user' | 'admin';
  phone?: string;
}): UserRecord {
  const db = getDatabase();
  const id = `usr-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`;
  const now = new Date().toISOString();
  const role = data.role || 'user';

  const stmt = db.prepare(`
    INSERT INTO users (id, name, email, password_hash, salt, role, phone, created_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `);

  stmt.run(
    id,
    data.name.trim(),
    data.email.trim(),
    data.passwordHash,
    data.salt,
    role,
    data.phone ? data.phone.trim() : null,
    now
  );

  return {
    id,
    name: data.name.trim(),
    email: data.email.trim(),
    passwordHash: data.passwordHash,
    salt: data.salt,
    role,
    phone: data.phone ? data.phone.trim() : undefined,
    createdAt: now,
  };
}

export function getAllUsers(): UserRecord[] {
  const db = getDatabase();
  const stmt = db.prepare('SELECT * FROM users ORDER BY created_at DESC');
  const rows = stmt.all() as unknown as UserRow[];
  return rows.map(mapUserRow);
}
