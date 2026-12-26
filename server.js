'use strict';

const crypto = require('node:crypto');
const fs = require('node:fs');
const http = require('node:http');
const path = require('node:path');
const { DatabaseSync } = require('node:sqlite');

const ROOT = __dirname;
const DATABASE_PATH = process.env.ARCADE_DB_PATH || path.join(ROOT, 'data', 'arcade.sqlite');
const SESSION_COOKIE = 'griffins_arcade_session';
const SESSION_LIFETIME_MS = 30 * 24 * 60 * 60 * 1000;
const XP_PER_LEVEL = 100;
const LEVEL_GEMS = 20;
const BUILTIN_GAMES = [];
const MISSIONS = [
  { id: 'first-run', title: 'Finish a run', description: 'Complete one arcade machine run.', minSeconds: 0, xp: 20, gems: 10 },
  { id: 'survive-15', title: 'Stay on the floor', description: 'Play the arcade for at least 15 seconds.', minSeconds: 15, xp: 30, gems: 15 },
  { id: 'survive-30', title: 'Arcade regular', description: 'Keep playing for at least 30 seconds.', minSeconds: 30, xp: 50, gems: 25 },
];
const SHOP_ITEMS = [
  { id: 'bg-aurora', name: 'Aurora Drift', category: 'background', price: 40, rarity: 'rare', icon: '🌌', color: 'forest', design: 'glow', tradable: 0 },
  { id: 'bg-neon-grid', name: 'Neon Grid', category: 'background', price: 35, rarity: 'uncommon', icon: '▦', color: 'ocean', design: 'grid', tradable: 0 },
  { id: 'bg-sunset', name: 'Sunset Nebula', category: 'background', price: 50, rarity: 'rare', icon: '🌠', color: 'ember', design: 'glow', tradable: 0 },
  { id: 'bg-midnight', name: 'Midnight Alley', category: 'background', price: 70, rarity: 'epic', icon: '🌃', color: 'violet', design: 'glow', tradable: 0 },
  { id: 'bg-arcade-rain', name: 'Arcade Rain', category: 'background', price: 65, rarity: 'rare', icon: '🌧️', color: 'ocean', design: 'grid', tradable: 0 },
  { id: 'avatar-neon-soul', name: 'Neon Soul', category: 'avatar', price: 75, rarity: 'epic', icon: '🖤', color: 'violet', design: 'stars', tradable: 0 },
  { id: 'avatar-cyber-rose', name: 'Cyber Rose', category: 'avatar', price: 80, rarity: 'epic', icon: '🌹', color: 'coral', design: 'glow', tradable: 0 },
  { id: 'bg-neon-heaven', name: 'Neon Heaven', category: 'background', price: 95, rarity: 'legendary', icon: '✨', color: 'violet', design: 'glow', tradable: 0 },
  { id: 'bg-red-lights', name: 'Red Light District', category: 'background', price: 88, rarity: 'legendary', icon: '🚨', color: 'ember', design: 'grid', tradable: 0 },
  { id: 'bg-phantom-city', name: 'Phantom City', category: 'background', price: 110, rarity: 'mythic', icon: '🌆', color: 'ocean', design: 'glow', tradable: 0 },
  { id: 'bg-golden-void', name: 'Golden Void', category: 'background', price: 120, rarity: 'mythic', icon: '🟡', color: 'ember', design: 'stars', tradable: 0 },
  { id: 'bg-ghost-grid', name: 'Ghost Grid', category: 'background', price: 92, rarity: 'legendary', icon: '👻', color: 'forest', design: 'grid', tradable: 0 },
  { id: 'avatar-shadow-kitsune', name: 'Shadow Kitsune', category: 'avatar', price: 130, rarity: 'mythic', icon: '🦊', color: 'violet', design: 'stars', tradable: 0 },
  { id: 'avatar-starlight-mage', name: 'Starlight Mage', category: 'avatar', price: 115, rarity: 'legendary', icon: '🧙', color: 'mint', design: 'glow', tradable: 0 },
  { id: 'avatar-crimson-demon', name: 'Crimson Demon', category: 'avatar', price: 125, rarity: 'mythic', icon: '😈', color: 'ember', design: 'glow', tradable: 0 },
  { id: 'avatar-celestial-idol', name: 'Celestial Idol', category: 'avatar', price: 105, rarity: 'legendary', icon: '🌟', color: 'gold', design: 'stars', tradable: 0 },
  { id: 'avatar-void-ninja', name: 'Void Ninja', category: 'avatar', price: 100, rarity: 'legendary', icon: '🥷', color: 'ocean', design: 'glow', tradable: 0 },
  { id: 'bg-blood-moon', name: 'Blood Moon District', category: 'background', price: 500, rarity: 'legendary', icon: '🌕', color: 'ember', design: 'glow', tradable: 0 },
  { id: 'bg-crimson-nebula', name: 'Crimson Nebula', category: 'background', price: 560, rarity: 'mythic', icon: '🌌', color: 'ember', design: 'stars', tradable: 0 },
  { id: 'bg-royal-arcade', name: 'Royal Arcade', category: 'background', price: 620, rarity: 'mythic', icon: '👑', color: 'violet', design: 'grid', tradable: 0 },
  { id: 'avatar-oni-empress', name: 'Oni Empress', category: 'avatar', price: 660, rarity: 'mythic', icon: '👹', color: 'coral', design: 'glow', tradable: 0 },
  { id: 'avatar-celestial-fox', name: 'Celestial Fox', category: 'avatar', price: 700, rarity: 'mythic', icon: '🦊', color: 'gold', design: 'stars', tradable: 0 },
  { id: 'avatar-arcade-phantom', name: 'Arcade Phantom', category: 'avatar', price: 590, rarity: 'legendary', icon: '🎭', color: 'ocean', design: 'glow', tradable: 0 },
  { id: 'avatar-ticket-attendant', name: 'Ticket Attendant', category: 'avatar', price: 95, rarity: 'epic', icon: '🎟️', color: 'violet', design: 'stars', tradable: 1 },
];
const LEGACY_NIGHT_SHIFT_ITEM_IDS = [
  'night-owl-patch',
  'moonlit-floor',
  'phantom-token',
  'red-shift-neon',
  'dawn-patrol-pin',
];
const AVATAR_CHARACTERS = new Set(['anime']);
const AVATAR_COLORS = new Set(['violet', 'mint', 'coral', 'gold']);
const STATIC_FILES = new Map([
  ['/', ['index.html', 'text/html; charset=utf-8']],
  ['/index.html', ['index.html', 'text/html; charset=utf-8']],
  ['/app.js', ['app.js', 'text/javascript; charset=utf-8']],
  ['/styles.css', ['styles.css', 'text/css; charset=utf-8']],
  ['/arcade.jpg', ['arcade.jpg', 'image/jpeg']],
  ['/loading.jpg', ['loading.jpg', 'image/jpeg']],
]);

class ApiError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

function createDatabase(filename = DATABASE_PATH) {
  if (filename !== ':memory:') fs.mkdirSync(path.dirname(filename), { recursive: true });
  const db = new DatabaseSync(filename);
  db.exec(`
    PRAGMA foreign_keys = ON;
    CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY,
      username TEXT NOT NULL COLLATE NOCASE UNIQUE,
      password_salt TEXT NOT NULL,
      password_hash TEXT NOT NULL,
      xp_total INTEGER NOT NULL DEFAULT 0 CHECK (xp_total >= 0),
      gems INTEGER NOT NULL DEFAULT 50 CHECK (gems >= 0),
      public_level INTEGER NOT NULL DEFAULT 1 CHECK (public_level IN (0, 1)),
      avatar_name TEXT NOT NULL DEFAULT 'Player',
      avatar_character TEXT NOT NULL DEFAULT 'pilot',
      avatar_color TEXT NOT NULL DEFAULT 'violet',
      theme_color TEXT NOT NULL DEFAULT 'violet',
      theme_design TEXT NOT NULL DEFAULT 'stars',
      created_at INTEGER NOT NULL
    );
    CREATE TABLE IF NOT EXISTS sessions (
      token_hash TEXT PRIMARY KEY,
      user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      expires_at INTEGER NOT NULL
    );
    CREATE TABLE IF NOT EXISTS game_runs (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      started_at INTEGER NOT NULL,
      completed_at INTEGER,
      duration_seconds INTEGER
    );
    CREATE TABLE IF NOT EXISTS mission_claims (
      user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      mission_id TEXT NOT NULL,
      day TEXT NOT NULL,
      claimed_at INTEGER NOT NULL,
      PRIMARY KEY (user_id, mission_id, day)
    );
    CREATE TABLE IF NOT EXISTS shop_items (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      category TEXT NOT NULL CHECK (category IN ('avatar', 'background')),
      price INTEGER NOT NULL CHECK (price >= 0),
      rarity TEXT NOT NULL,
      icon TEXT NOT NULL,
      color TEXT NOT NULL,
      design TEXT NOT NULL,
      tradable INTEGER NOT NULL DEFAULT 0 CHECK (tradable IN (0, 1))
    );
    CREATE TABLE IF NOT EXISTS inventory (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      item_id TEXT NOT NULL REFERENCES shop_items(id),
      equipped INTEGER NOT NULL DEFAULT 0 CHECK (equipped IN (0, 1)),
      acquired_at INTEGER NOT NULL
    );
    CREATE INDEX IF NOT EXISTS inventory_user_idx ON inventory(user_id);
    CREATE TABLE IF NOT EXISTS trades (
      id TEXT PRIMARY KEY,
      offered_by TEXT NOT NULL REFERENCES users(id),
      requested_by TEXT NOT NULL REFERENCES users(id),
      offer_inventory_id TEXT NOT NULL REFERENCES inventory(id),
      request_inventory_id TEXT NOT NULL REFERENCES inventory(id),
      status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'accepted', 'declined', 'cancelled')),
      created_at INTEGER NOT NULL,
      updated_at INTEGER NOT NULL
    );
    CREATE TABLE IF NOT EXISTS community_games (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      title TEXT NOT NULL,
      url TEXT NOT NULL,
      created_at INTEGER NOT NULL,
      UNIQUE(user_id, url)
    );
  `);
  const insertItem = db.prepare(`
    INSERT OR IGNORE INTO shop_items (id, name, category, price, rarity, icon, color, design, tradable)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);
  for (const item of SHOP_ITEMS) {
    insertItem.run(item.id, item.name, item.category, item.price, item.rarity, item.icon, item.color, item.design, item.tradable);
  }
  const placeholders = LEGACY_NIGHT_SHIFT_ITEM_IDS.map(() => '?').join(', ');
  db.prepare(`
    DELETE FROM trades
    WHERE offer_inventory_id IN (SELECT id FROM inventory WHERE item_id IN (${placeholders}))
       OR request_inventory_id IN (SELECT id FROM inventory WHERE item_id IN (${placeholders}))
  `).run(...LEGACY_NIGHT_SHIFT_ITEM_IDS, ...LEGACY_NIGHT_SHIFT_ITEM_IDS);
  db.prepare(`DELETE FROM inventory WHERE item_id IN (${placeholders})`)
    .run(...LEGACY_NIGHT_SHIFT_ITEM_IDS);
  db.prepare(`DELETE FROM shop_items WHERE id IN (${placeholders})`)
    .run(...LEGACY_NIGHT_SHIFT_ITEM_IDS);
  return db;
}

function sendJson(res, status, value, headers = {}) {
  res.writeHead(status, {
    'content-type': 'application/json; charset=utf-8',
    'cache-control': 'no-store',
    'x-content-type-options': 'nosniff',
    'referrer-policy': 'same-origin',
    ...headers,
  });
  res.end(JSON.stringify(value));
}

function fail(status, message) {
  throw new ApiError(status, message);
}

async function readJson(req) {
  const chunks = [];
  let size = 0;
  for await (const chunk of req) {
    size += chunk.length;
    if (size > 16_384) fail(413, 'Request body is too large.');
    chunks.push(chunk);
  }
  if (!chunks.length) return {};
  if (!req.headers['content-type']?.startsWith('application/json')) fail(415, 'Send JSON content.');
  try {
    return JSON.parse(Buffer.concat(chunks).toString('utf8'));
  } catch {
    fail(400, 'Request body must be valid JSON.');
  }
}

function parseCookies(header = '') {
  return Object.fromEntries(header.split(';').map((part) => {
    const separator = part.indexOf('=');
    return separator < 0
      ? ['', '']
      : [part.slice(0, separator).trim(), part.slice(separator + 1).trim()];
  }).filter(([key]) => key));
}

function hashToken(token) {
  return crypto.createHash('sha256').update(token).digest('hex');
}

function setSessionCookie(res, token, maxAge) {
  const secure = process.env.NODE_ENV === 'production' ? '; Secure' : '';
  res.setHeader('set-cookie', `${SESSION_COOKIE}=${token}; HttpOnly; SameSite=Strict; Path=/; Max-Age=${maxAge}${secure}`);
}

function checkSameOrigin(req) {
  const origin = req.headers.origin;
  if (!origin) return;
  let originHost;
  try {
    originHost = new URL(origin).host;
  } catch {
    fail(403, 'Invalid request origin.');
  }
  if (originHost !== req.headers.host) fail(403, 'Cross-origin requests are not allowed.');
}

function getUser(db, userId) {
  return db.prepare('SELECT * FROM users WHERE id = ?').get(userId);
}

function getSessionUser(db, req) {
  db.prepare('DELETE FROM sessions WHERE expires_at < ?').run(Date.now());
  const token = parseCookies(req.headers.cookie)[SESSION_COOKIE];
  if (!token || token.length > 200) return null;
  const session = db.prepare(`
    SELECT users.* FROM sessions
    JOIN users ON users.id = sessions.user_id
    WHERE sessions.token_hash = ? AND sessions.expires_at > ?
  `).get(hashToken(token), Date.now());
  return session || null;
}

function requireUser(db, req) {
  const user = getSessionUser(db, req);
  if (!user) fail(401, 'Sign in to use player features.');
  return user;
}

function calculateLevel(xpTotal) {
  return Math.floor(xpTotal / XP_PER_LEVEL) + 1;
}

function getInventory(db, userId) {
  return db.prepare(`
    SELECT inventory.id, inventory.item_id AS itemId, inventory.equipped,
      shop_items.name, shop_items.category, shop_items.rarity, shop_items.icon,
      shop_items.color, shop_items.design, shop_items.tradable
    FROM inventory JOIN shop_items ON shop_items.id = inventory.item_id
    WHERE inventory.user_id = ? ORDER BY inventory.acquired_at
  `).all(userId).map((item) => ({ ...item, equipped: Boolean(item.equipped), tradable: Boolean(item.tradable) }));
}

function getTodayMissions(db, userId) {
  const today = new Date().toISOString().slice(0, 10);
  const claims = new Set(db.prepare('SELECT mission_id FROM mission_claims WHERE user_id = ? AND day = ?').all(userId, today).map((row) => row.mission_id));
  return MISSIONS.map((mission) => ({ ...mission, completed: claims.has(mission.id) }));
}

const BLACK_MARKET_INTERVAL_MS = 2 * 60 * 60 * 1000;
const BLACK_MARKET_IDS = [
  'bg-midnight',
  'bg-arcade-rain',
  'bg-neon-heaven',
  'bg-red-lights',
  'bg-phantom-city',
  'bg-golden-void',
  'bg-ghost-grid',
  'avatar-neon-soul',
  'avatar-cyber-rose',
  'avatar-shadow-kitsune',
  'avatar-starlight-mage',
  'avatar-crimson-demon',
  'avatar-celestial-idol',
  'avatar-void-ninja',
  'bg-blood-moon',
  'bg-crimson-nebula',
  'bg-royal-arcade',
  'avatar-oni-empress',
  'avatar-celestial-fox',
  'avatar-arcade-phantom',
];
const BLACK_MARKET_PREMIUM_IDS = new Set([
  'bg-blood-moon',
  'bg-crimson-nebula',
  'bg-royal-arcade',
  'avatar-oni-empress',
  'avatar-celestial-fox',
  'avatar-arcade-phantom',
]);

function getBlackMarket(db, inventory, now = Date.now()) {
  const resetAt = (Math.floor(now / BLACK_MARKET_INTERVAL_MS) + 1) * BLACK_MARKET_INTERVAL_MS;
  const cycle = Math.floor(now / BLACK_MARKET_INTERVAL_MS);
  const rotatePool = (pool, offset) => {
    const shift = offset % pool.length;
    return [...pool.slice(shift), ...pool.slice(0, shift)];
  };
  const premiumIds = BLACK_MARKET_IDS.filter((id) => BLACK_MARKET_PREMIUM_IDS.has(id));
  const regularIds = BLACK_MARKET_IDS.filter((id) => !BLACK_MARKET_PREMIUM_IDS.has(id));
  const selectedIds = [
    ...rotatePool(premiumIds, cycle).slice(0, 2),
    ...rotatePool(regularIds, cycle).slice(0, 2),
  ];
  const items = selectedIds.map((id) => db.prepare('SELECT * FROM shop_items WHERE id = ?').get(id)).filter(Boolean);
  return {
    resetAt,
    intervalMs: BLACK_MARKET_INTERVAL_MS,
    items: items.map((item) => ({
      ...item,
      marketPrice: BLACK_MARKET_PREMIUM_IDS.has(item.id)
        ? item.price
        : Math.max(10, Math.floor(item.price * (0.75 + ((cycle + item.price) % 4) * 0.1))),
      sellPrice: Math.max(5, Math.floor(item.price * 0.5)),
      owned: inventory.some((entry) => entry.itemId === item.id),
    })),
  };
}

function getPlayerState(db, user) {
  const level = calculateLevel(user.xp_total);
  const inventory = getInventory(db, user.id);
  const activeAvatar = inventory.find((item) => item.category === 'avatar' && item.equipped);
  const activeBackground = inventory.find((item) => item.category === 'background' && item.equipped);
  const games = db.prepare('SELECT id, title, url FROM community_games WHERE user_id = ? ORDER BY created_at').all(user.id);
  const gameSlots = Math.max(0, level - 1);
  const shop = db.prepare('SELECT * FROM shop_items ORDER BY category, price').all()
    .filter((item) => !BLACK_MARKET_PREMIUM_IDS.has(item.id))
    .map((item) => ({
    ...item,
    owned: inventory.some((entry) => entry.itemId === item.id),
  }));
  return {
    user: {
      id: user.id,
      username: user.username,
      level,
      xp: user.xp_total % XP_PER_LEVEL,
      xpToNext: XP_PER_LEVEL,
      xpTotal: user.xp_total,
      gems: user.gems,
      publicLevel: Boolean(user.public_level),
      avatar: { name: user.avatar_name, character: user.avatar_character, color: user.avatar_color, item: activeAvatar || null },
      theme: activeBackground
        ? { color: activeBackground.color, design: activeBackground.design }
        : { color: user.theme_color, design: user.theme_design },
    },
    missions: getTodayMissions(db, user.id),
    inventory,
    shop,
    blackMarket: getBlackMarket(db, inventory),
    games,
    gameSlots,
    gamesUsed: games.length,
    unlockedGames: BUILTIN_GAMES.filter((game) => game.unlockLevel <= level),
    nextGame: BUILTIN_GAMES.find((game) => game.unlockLevel === level + 1) || null,
  };
}

function createSession(db, userId, res) {
  const token = crypto.randomBytes(32).toString('base64url');
  const expiresAt = Date.now() + SESSION_LIFETIME_MS;
  db.prepare('INSERT INTO sessions (token_hash, user_id, expires_at) VALUES (?, ?, ?)').run(hashToken(token), userId, expiresAt);
  setSessionCookie(res, token, SESSION_LIFETIME_MS / 1000);
}

function validateUsername(value) {
  if (typeof value !== 'string' || !/^[a-zA-Z0-9_]{3,20}$/.test(value)) {
    fail(400, 'Username must be 3–20 letters, numbers, or underscores.');
  }
  return value;
}

function validatePassword(value) {
  if (typeof value !== 'string' || value.length < 10 || value.length > 200) {
    fail(400, 'Password must be between 10 and 200 characters.');
  }
  return value;
}

function validateGameUrl(value) {
  if (typeof value !== 'string' || value.length > 2048) fail(400, 'Enter a valid HTTPS game URL.');
  let url;
  try {
    url = new URL(value);
  } catch {
    fail(400, 'Enter a valid HTTPS game URL.');
  }
  if (url.protocol !== 'https:' || url.username || url.password) fail(400, 'Game links must use HTTPS and cannot contain credentials.');
  return url.href;
}

function transaction(db, action) {
  db.exec('BEGIN IMMEDIATE');
  try {
    const value = action();
    db.exec('COMMIT');
    return value;
  } catch (error) {
    db.exec('ROLLBACK');
    throw error;
  }
}

async function handleApi(db, req, res, url) {
  const { pathname } = url;
  const method = req.method;
  if (method !== 'GET' && method !== 'HEAD') checkSameOrigin(req);

  if (method === 'GET' && pathname === '/api/health') {
    sendJson(res, 200, { ok: true });
    return;
  }

  if (method === 'POST' && pathname === '/api/register') {
    const body = await readJson(req);
    const username = validateUsername(body.username);
    const password = validatePassword(body.password);
    const salt = crypto.randomBytes(16);
    const hash = crypto.scryptSync(password, salt, 64);
    const userId = crypto.randomUUID();
    try {
      db.prepare(`
        INSERT INTO users (id, username, password_salt, password_hash, created_at)
        VALUES (?, ?, ?, ?, ?)
      `).run(userId, username, salt.toString('hex'), hash.toString('hex'), Date.now());
    } catch (error) {
      if (error.errcode === 2067) fail(409, 'That username is already taken.');
      throw error;
    }
    createSession(db, userId, res);
    sendJson(res, 201, getPlayerState(db, getUser(db, userId)));
    return;
  }

  if (method === 'POST' && pathname === '/api/login') {
    const body = await readJson(req);
    const username = validateUsername(body.username);
    const user = db.prepare('SELECT * FROM users WHERE username = ? COLLATE NOCASE').get(username);
    if (!user) fail(401, 'Invalid username or password.');
    const actual = crypto.scryptSync(validatePassword(body.password), Buffer.from(user.password_salt, 'hex'), 64);
    const expected = Buffer.from(user.password_hash, 'hex');
    if (actual.length !== expected.length || !crypto.timingSafeEqual(actual, expected)) fail(401, 'Invalid username or password.');
    createSession(db, user.id, res);
    sendJson(res, 200, getPlayerState(db, user));
    return;
  }

  if (method === 'POST' && pathname === '/api/logout') {
    const token = parseCookies(req.headers.cookie)[SESSION_COOKIE];
    if (token) db.prepare('DELETE FROM sessions WHERE token_hash = ?').run(hashToken(token));
    setSessionCookie(res, '', 0);
    sendJson(res, 200, { ok: true });
    return;
  }

  const user = requireUser(db, req);

  if (method === 'GET' && pathname === '/api/me') {
    sendJson(res, 200, getPlayerState(db, user));
    return;
  }

  if (method === 'PATCH' && pathname === '/api/profile/privacy') {
    const body = await readJson(req);
    if (typeof body.publicLevel !== 'boolean') fail(400, 'publicLevel must be true or false.');
    db.prepare('UPDATE users SET public_level = ? WHERE id = ?').run(Number(body.publicLevel), user.id);
    sendJson(res, 200, { publicLevel: body.publicLevel });
    return;
  }

  if (method === 'PATCH' && pathname === '/api/profile/avatar') {
    const body = await readJson(req);
    if (typeof body.name !== 'string' || !body.name.trim() || body.name.trim().length > 20) fail(400, 'Avatar name must be 1–20 characters.');
    if (!AVATAR_CHARACTERS.has(body.character) || !AVATAR_COLORS.has(body.color)) fail(400, 'Choose a supported avatar character and color.');
    db.prepare('UPDATE users SET avatar_name = ?, avatar_character = ?, avatar_color = ? WHERE id = ?')
      .run(body.name.trim(), body.character, body.color, user.id);
    sendJson(res, 200, getPlayerState(db, getUser(db, user.id)));
    return;
  }

  if (method === 'PATCH' && pathname === '/api/profile/theme') {
    const body = await readJson(req);
    if (!['violet', 'ocean', 'ember', 'forest'].includes(body.color) || !['stars', 'grid', 'glow'].includes(body.design)) {
      fail(400, 'Choose a supported background color and design.');
    }
    db.prepare('UPDATE users SET theme_color = ?, theme_design = ? WHERE id = ?').run(body.color, body.design, user.id);
    sendJson(res, 200, { theme: { color: body.color, design: body.design } });
    return;
  }

  if (method === 'POST' && pathname === '/api/game-runs') {
    const runId = crypto.randomUUID();
    db.prepare('INSERT INTO game_runs (id, user_id, started_at) VALUES (?, ?, ?)').run(runId, user.id, Date.now());
    sendJson(res, 201, { runId });
    return;
  }

  const completeRun = pathname.match(/^\/api\/game-runs\/([0-9a-f-]+)\/complete$/i);
  if (method === 'POST' && completeRun) {
    const body = await readJson(req);
    if (!Number.isFinite(body.survivedSeconds) || body.survivedSeconds < 0) fail(400, 'survivedSeconds must be a non-negative number.');
    const run = db.prepare('SELECT * FROM game_runs WHERE id = ? AND user_id = ?').get(completeRun[1], user.id);
    if (!run) fail(404, 'Game run not found.');
    if (run.completed_at) fail(409, 'This game run has already been completed.');
    const now = Date.now();
    const duration = Math.max(0, Math.min(600, Math.floor(body.survivedSeconds), Math.floor((now - run.started_at) / 1000)));
    const day = new Date(now).toISOString().slice(0, 10);
    const result = transaction(db, () => {
      db.prepare('UPDATE game_runs SET completed_at = ?, duration_seconds = ? WHERE id = ?').run(now, duration, run.id);
      let xpGained = 0;
      let gemsGained = 0;
      const completedMissions = [];
      for (const mission of MISSIONS) {
        if (duration < mission.minSeconds) continue;
        const claim = db.prepare('INSERT OR IGNORE INTO mission_claims (user_id, mission_id, day, claimed_at) VALUES (?, ?, ?, ?)')
          .run(user.id, mission.id, day, now);
        if (claim.changes) {
          xpGained += mission.xp;
          gemsGained += mission.gems;
          completedMissions.push(mission.id);
        }
      }
      const xpBefore = getUser(db, user.id).xp_total;
      const xpAfter = xpBefore + xpGained;
      const levelsGained = calculateLevel(xpAfter) - calculateLevel(xpBefore);
      gemsGained += levelsGained * LEVEL_GEMS;
      db.prepare('UPDATE users SET xp_total = ?, gems = gems + ? WHERE id = ?').run(xpAfter, gemsGained, user.id);
      return { duration, xpGained, gemsGained, levelsGained, completedMissions };
    });
    sendJson(res, 200, { ...result, ...getPlayerState(db, getUser(db, user.id)) });
    return;
  }

  if (method === 'GET' && pathname === '/api/players') {
    const players = db.prepare(`
      SELECT id, username, xp_total, avatar_name, avatar_character, avatar_color
      FROM users WHERE public_level = 1 AND id != ?
      ORDER BY xp_total DESC, username COLLATE NOCASE LIMIT 50
    `).all(user.id).map((player) => ({
      id: player.id,
      username: player.username,
      level: calculateLevel(player.xp_total),
      avatar: { name: player.avatar_name, character: player.avatar_character, color: player.avatar_color },
      tradeItems: db.prepare(`
        SELECT inventory.id, shop_items.name, shop_items.icon, shop_items.rarity
        FROM inventory JOIN shop_items ON shop_items.id = inventory.item_id
        WHERE inventory.user_id = ? AND shop_items.category = 'avatar' AND shop_items.tradable = 1
      `).all(player.id),
    }));
    sendJson(res, 200, players);
    return;
  }

  if (method === 'GET' && pathname === '/api/shop') {
    sendJson(res, 200, getPlayerState(db, user).shop);
    return;
  }

  const marketBuy = pathname.match(/^\/api\/black-market\/([a-z0-9-]+)\/buy$/);
  if (method === 'POST' && marketBuy) {
    const market = getBlackMarket(db, getInventory(db, user.id));
    const item = market.items.find((candidate) => candidate.id === marketBuy[1]);
    if (!item) fail(404, 'This item is no longer available at the ticket counter.');
    if (item.owned) fail(409, 'You already own this item.');
    const inventoryId = crypto.randomUUID();
    transaction(db, () => {
      const debit = db.prepare('UPDATE users SET gems = gems - ? WHERE id = ? AND gems >= ?')
        .run(item.marketPrice, user.id, item.marketPrice);
      if (!debit.changes) fail(400, 'You do not have enough gems for this item.');
      db.prepare('INSERT INTO inventory (id, user_id, item_id, acquired_at) VALUES (?, ?, ?, ?)')
        .run(inventoryId, user.id, item.id, Date.now());
    });
    sendJson(res, 201, getPlayerState(db, getUser(db, user.id)));
    return;
  }

  const sellItem = pathname.match(/^\/api\/inventory\/([0-9a-f-]+)\/sell$/i);
  if (method === 'POST' && sellItem) {
    const owned = db.prepare(`
      SELECT inventory.id, inventory.item_id, inventory.equipped, shop_items.price
      FROM inventory JOIN shop_items ON shop_items.id = inventory.item_id
      WHERE inventory.id = ? AND inventory.user_id = ?
    `).get(sellItem[1], user.id);
    if (!owned) fail(404, 'Inventory item not found.');
    const sellPrice = Math.max(5, Math.floor(owned.price * 0.5));
    transaction(db, () => {
      db.prepare('UPDATE users SET gems = gems + ? WHERE id = ?').run(sellPrice, user.id);
      db.prepare('DELETE FROM inventory WHERE id = ? AND user_id = ?').run(owned.id, user.id);
    });
    sendJson(res, 200, getPlayerState(db, getUser(db, user.id)));
    return;
  }

  const purchase = pathname.match(/^\/api\/shop\/([a-z0-9-]+)\/purchase$/);
  if (method === 'POST' && purchase) {
    const item = db.prepare('SELECT * FROM shop_items WHERE id = ?').get(purchase[1]);
    if (!item) fail(404, 'Shop item not found.');
    const inventoryId = crypto.randomUUID();
    transaction(db, () => {
      const debit = db.prepare('UPDATE users SET gems = gems - ? WHERE id = ? AND gems >= ?')
        .run(item.price, user.id, item.price);
      if (!debit.changes) fail(400, 'You do not have enough gems for this item.');
      const owned = db.prepare('SELECT id FROM inventory WHERE user_id = ? AND item_id = ?').get(user.id, item.id);
      if (owned) fail(409, 'You already own this item.');
      db.prepare('INSERT INTO inventory (id, user_id, item_id, acquired_at) VALUES (?, ?, ?, ?)')
        .run(inventoryId, user.id, item.id, Date.now());
    });
    sendJson(res, 201, getPlayerState(db, getUser(db, user.id)));
    return;
  }

  const equip = pathname.match(/^\/api\/inventory\/([0-9a-f-]+)\/equip$/i);
  if (method === 'POST' && equip) {
    const owned = db.prepare(`
      SELECT inventory.id, inventory.item_id, shop_items.category
      FROM inventory JOIN shop_items ON shop_items.id = inventory.item_id
      WHERE inventory.id = ? AND inventory.user_id = ?
    `).get(equip[1], user.id);
    if (!owned) fail(404, 'Inventory item not found.');
    transaction(db, () => {
      db.prepare(`
        UPDATE inventory SET equipped = 0
        WHERE user_id = ? AND item_id IN (SELECT id FROM shop_items WHERE category = ?)
      `).run(user.id, owned.category);
      db.prepare('UPDATE inventory SET equipped = 1 WHERE id = ? AND user_id = ?').run(owned.id, user.id);
      if (owned.category === 'background') {
        db.prepare(`
          UPDATE users SET theme_color = (SELECT color FROM shop_items WHERE id = ?),
            theme_design = (SELECT design FROM shop_items WHERE id = ?) WHERE id = ?
        `).run(owned.item_id, owned.item_id, user.id);
      }
    });
    sendJson(res, 200, getPlayerState(db, getUser(db, user.id)));
    return;
  }

  if (method === 'POST' && pathname === '/api/games') {
    const body = await readJson(req);
    if (typeof body.title !== 'string' || !body.title.trim() || body.title.trim().length > 60) fail(400, 'Game title must be 1–60 characters.');
    const gameUrl = validateGameUrl(body.url);
    const level = calculateLevel(user.xp_total);
    const maxSlots = Math.max(0, level - 1);
    const usedSlots = db.prepare('SELECT COUNT(*) AS count FROM community_games WHERE user_id = ?').get(user.id).count;
    if (usedSlots >= maxSlots) fail(403, `Reach level ${level + 1} to unlock another game slot.`);
    const id = crypto.randomUUID();
    try {
      db.prepare('INSERT INTO community_games (id, user_id, title, url, created_at) VALUES (?, ?, ?, ?, ?)')
        .run(id, user.id, body.title.trim(), gameUrl, Date.now());
    } catch (error) {
      if (error.errcode === 2067) fail(409, 'You have already added that game URL.');
      throw error;
    }
    sendJson(res, 201, getPlayerState(db, getUser(db, user.id)));
    return;
  }

  const removeGame = pathname.match(/^\/api\/games\/([0-9a-f-]+)$/i);
  if (method === 'DELETE' && removeGame) {
    const result = db.prepare('DELETE FROM community_games WHERE id = ? AND user_id = ?').run(removeGame[1], user.id);
    if (!result.changes) fail(404, 'Game not found.');
    sendJson(res, 200, getPlayerState(db, getUser(db, user.id)));
    return;
  }

  if (method === 'GET' && pathname === '/api/trades') {
    const trades = db.prepare(`
      SELECT trades.*, offered.username AS offered_username, requested.username AS requested_username,
        offer_item.name AS offer_name, offer_item.icon AS offer_icon,
        request_item.name AS request_name, request_item.icon AS request_icon
      FROM trades
      JOIN users AS offered ON offered.id = trades.offered_by
      JOIN users AS requested ON requested.id = trades.requested_by
      JOIN inventory AS offer_inventory ON offer_inventory.id = trades.offer_inventory_id
      JOIN shop_items AS offer_item ON offer_item.id = offer_inventory.item_id
      JOIN inventory AS request_inventory ON request_inventory.id = trades.request_inventory_id
      JOIN shop_items AS request_item ON request_item.id = request_inventory.item_id
      WHERE trades.offered_by = ? OR trades.requested_by = ?
      ORDER BY trades.created_at DESC LIMIT 50
    `).all(user.id, user.id);
    sendJson(res, 200, trades);
    return;
  }

  if (method === 'POST' && pathname === '/api/trades') {
    const body = await readJson(req);
    if (typeof body.username !== 'string' || typeof body.offerInventoryId !== 'string' || typeof body.requestInventoryId !== 'string') {
      fail(400, 'Choose a player and one avatar item from each inventory.');
    }
    const recipient = db.prepare('SELECT id FROM users WHERE username = ? COLLATE NOCASE').get(body.username.trim());
    if (!recipient) fail(404, 'Player not found.');
    if (recipient.id === user.id) fail(400, 'You cannot trade with yourself.');
    const offer = db.prepare(`
      SELECT inventory.id FROM inventory JOIN shop_items ON shop_items.id = inventory.item_id
      WHERE inventory.id = ? AND inventory.user_id = ? AND shop_items.category = 'avatar' AND shop_items.tradable = 1
    `).get(body.offerInventoryId, user.id);
    const request = db.prepare(`
      SELECT inventory.id FROM inventory JOIN shop_items ON shop_items.id = inventory.item_id
      WHERE inventory.id = ? AND inventory.user_id = ? AND shop_items.category = 'avatar' AND shop_items.tradable = 1
    `).get(body.requestInventoryId, recipient.id);
    if (!offer || !request) fail(400, 'Trade items must be tradable avatars owned by the correct players.');
    const id = crypto.randomUUID();
    const now = Date.now();
    db.prepare(`
      INSERT INTO trades (id, offered_by, requested_by, offer_inventory_id, request_inventory_id, created_at, updated_at)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `).run(id, user.id, recipient.id, offer.id, request.id, now, now);
    sendJson(res, 201, { id, status: 'pending' });
    return;
  }

  const tradeAction = pathname.match(/^\/api\/trades\/([0-9a-f-]+)\/(accept|decline|cancel)$/i);
  if (method === 'POST' && tradeAction) {
    const [, tradeId, action] = tradeAction;
    const trade = db.prepare('SELECT * FROM trades WHERE id = ?').get(tradeId);
    if (!trade) fail(404, 'Trade not found.');
    if (trade.status !== 'pending') fail(409, 'This trade is no longer pending.');
    if ((action === 'accept' || action === 'decline') && trade.requested_by !== user.id) fail(403, 'Only the receiving player can accept or decline.');
    if (action === 'cancel' && trade.offered_by !== user.id) fail(403, 'Only the player who offered the trade can cancel it.');
    if (action === 'decline' || action === 'cancel') {
      db.prepare('UPDATE trades SET status = ?, updated_at = ? WHERE id = ?').run(action === 'decline' ? 'declined' : 'cancelled', Date.now(), tradeId);
      sendJson(res, 200, { ok: true });
      return;
    }
    transaction(db, () => {
      const offer = db.prepare('SELECT user_id FROM inventory WHERE id = ?').get(trade.offer_inventory_id);
      const request = db.prepare('SELECT user_id FROM inventory WHERE id = ?').get(trade.request_inventory_id);
      if (offer?.user_id !== trade.offered_by || request?.user_id !== trade.requested_by) fail(409, 'A trade item is no longer available.');
      db.prepare('UPDATE inventory SET user_id = ?, equipped = 0 WHERE id = ?').run(trade.requested_by, trade.offer_inventory_id);
      db.prepare('UPDATE inventory SET user_id = ?, equipped = 0 WHERE id = ?').run(trade.offered_by, trade.request_inventory_id);
      db.prepare('UPDATE trades SET status = ?, updated_at = ? WHERE id = ?').run('accepted', Date.now(), tradeId);
    });
    sendJson(res, 200, { ok: true });
    return;
  }

  sendJson(res, 404, { error: 'API route not found.' });
}

function serveStatic(req, res, pathname) {
  const entry = STATIC_FILES.get(pathname);
  if (!entry || (req.method !== 'GET' && req.method !== 'HEAD')) {
    sendJson(res, 404, { error: 'Page not found.' });
    return;
  }
  const [filename, contentType] = entry;
  const contents = fs.readFileSync(path.join(ROOT, filename));
  res.writeHead(200, {
    'content-type': contentType,
    'cache-control': 'no-cache',
    'x-content-type-options': 'nosniff',
    'referrer-policy': 'same-origin',
    'x-frame-options': 'DENY',
  });
  res.end(req.method === 'HEAD' ? undefined : contents);
}

function createArcadeServer({ databasePath = DATABASE_PATH } = {}) {
  const db = createDatabase(databasePath);
  const server = http.createServer(async (req, res) => {
    try {
      const url = new URL(req.url, 'http://localhost');
      if (url.pathname.startsWith('/api/')) {
        await handleApi(db, req, res, url);
      } else {
        serveStatic(req, res, url.pathname);
      }
    } catch (error) {
      if (error instanceof ApiError) {
        sendJson(res, error.status, { error: error.message });
        return;
      }
      console.error('Arcade server request failed.', error);
      sendJson(res, 500, { error: 'The server could not complete that request.' });
    }
  });
  server.on('close', () => db.close());
  return server;
}

if (require.main === module) {
  const server = createArcadeServer();
  const port = Number(process.env.PORT || 8000);
  server.listen(port, '0.0.0.0', () => {
    console.log(`Griffin's Open Arcade listening on http://localhost:${port}`);
  });
}

module.exports = { createArcadeServer, createDatabase };
