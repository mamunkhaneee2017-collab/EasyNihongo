-- EasyJapanese database schema

CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    full_name TEXT NOT NULL,
    email TEXT NOT NULL UNIQUE,
    password_hash TEXT NOT NULL,
    role TEXT NOT NULL CHECK(role IN ('student','admin')) DEFAULT 'student',
    country TEXT,
    current_level TEXT,
    target_level TEXT,
    daily_goal_minutes INTEGER NOT NULL DEFAULT 60,
    avatar_path TEXT,
    xp INTEGER NOT NULL DEFAULT 0,
    is_active INTEGER NOT NULL DEFAULT 1,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS activity_log (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    activity_date TEXT NOT NULL,
    minutes INTEGER NOT NULL DEFAULT 0,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS quiz_attempts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    level TEXT NOT NULL,
    correct INTEGER NOT NULL,
    total INTEGER NOT NULL,
    percent INTEGER NOT NULL,
    taken_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS progress_items (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    content_type TEXT NOT NULL CHECK(content_type IN ('kanji','grammar','hiragana','katakana','vocabulary','vocabulary-topic','onomatopoeia')),
    level TEXT NOT NULL,
    item_index INTEGER NOT NULL,
    completed_at TEXT NOT NULL DEFAULT (datetime('now')),
    UNIQUE(user_id, content_type, level, item_index)
);

CREATE TABLE IF NOT EXISTS favorites (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    content_type TEXT NOT NULL CHECK(content_type IN ('hiragana','katakana','vocabulary','vocabulary-topic','grammar','kanji','onomatopoeia')),
    level TEXT NOT NULL DEFAULT '',
    item_index INTEGER NOT NULL,
    created_at TEXT NOT NULL DEFAULT (datetime('now')),
    UNIQUE(user_id, content_type, level, item_index)
);

CREATE TABLE IF NOT EXISTS character_progress (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    content_type TEXT NOT NULL CHECK(content_type IN ('hiragana','katakana')),
    item_index INTEGER NOT NULL,
    status TEXT NOT NULL CHECK(status IN ('learning','practicing','completed','mastered')) DEFAULT 'learning',
    best_accuracy INTEGER NOT NULL DEFAULT 0,
    practice_count INTEGER NOT NULL DEFAULT 0,
    last_practiced_at TEXT,
    updated_at TEXT NOT NULL DEFAULT (datetime('now')),
    UNIQUE(user_id, content_type, item_index)
);

-- Legacy/superseded: vocabulary now has real per-word chapters and tracks
-- progress the same way as kanji/grammar, via progress_items with
-- content_type='vocabulary'. This table is kept only so any pre-existing
-- rows aren't lost; nothing reads or writes it anymore.
CREATE TABLE IF NOT EXISTS vocabulary_progress (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    level TEXT NOT NULL,
    completed INTEGER NOT NULL DEFAULT 0,
    completed_at TEXT,
    UNIQUE(user_id, level)
);

-- Result certificates / score reports for JLPT-style mock tests. The
-- student's name, country and birth date are copied in at issue time, so
-- a later profile edit doesn't change an already-printed certificate.
-- cert_no is random (not guessable) and is what /pages/verify.html looks up.
CREATE TABLE IF NOT EXISTS certificates (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    cert_no TEXT NOT NULL UNIQUE,
    user_id INTEGER REFERENCES users(id) ON DELETE SET NULL,
    test_key TEXT NOT NULL,
    test_title TEXT NOT NULL,
    level TEXT NOT NULL,
    score INTEGER NOT NULL,
    max_score INTEGER NOT NULL,
    pass_mark INTEGER,
    passed INTEGER NOT NULL,
    sections_json TEXT,
    attempt_at INTEGER NOT NULL,
    full_name TEXT NOT NULL,
    country TEXT,
    date_of_birth TEXT,
    issued_at TEXT NOT NULL DEFAULT (datetime('now')),
    UNIQUE(user_id, test_key, attempt_at)
);

CREATE TABLE IF NOT EXISTS materials (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    filename TEXT NOT NULL,
    original_name TEXT NOT NULL,
    level TEXT NOT NULL,
    category TEXT NOT NULL,
    mime_type TEXT NOT NULL,
    size_bytes INTEGER NOT NULL,
    status TEXT NOT NULL CHECK(status IN ('draft','published')) DEFAULT 'draft',
    uploaded_by INTEGER REFERENCES users(id) ON DELETE SET NULL,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

-- Contact-page inquiries. `category` is the topic picked from the
-- dropdown (Question/Course/...), `subject` is the free-text title.
-- status: new (未対応) → in_progress (対応中) → replied (完了).
CREATE TABLE IF NOT EXISTS messages (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    inquiry_no TEXT UNIQUE,
    contact_type TEXT NOT NULL CHECK(contact_type IN ('individual','corporate')) DEFAULT 'individual',
    company TEXT,
    department TEXT,
    name TEXT NOT NULL,
    name_kana TEXT,
    email TEXT NOT NULL,
    phone TEXT,
    country TEXT,
    postal_code TEXT,
    prefecture TEXT,
    address TEXT,
    category TEXT NOT NULL DEFAULT 'Other',
    subject TEXT NOT NULL,
    message TEXT NOT NULL,
    status TEXT NOT NULL CHECK(status IN ('new','in_progress','replied')) DEFAULT 'new',
    memo TEXT,
    reply_text TEXT,
    replied_at TEXT,
    updated_at TEXT,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS page_views (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    path TEXT NOT NULL,
    device_type TEXT NOT NULL DEFAULT 'unknown',
    user_agent TEXT,
    ip TEXT,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS advertisements (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    type TEXT NOT NULL CHECK(type IN ('text','banner')),
    title TEXT NOT NULL,
    content TEXT,
    media_path TEXT,
    media_type TEXT CHECK(media_type IN ('image','video')),
    link_url TEXT,
    start_date TEXT,
    end_date TEXT,
    priority INTEGER NOT NULL DEFAULT 0,
    is_active INTEGER NOT NULL DEFAULT 1,
    created_by INTEGER REFERENCES users(id) ON DELETE SET NULL,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS hero_photos (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    image_path TEXT NOT NULL,
    shape TEXT NOT NULL DEFAULT 'normal' CHECK(shape IN ('normal','circle','rounded-square','blob','hexagon')),
    display_order INTEGER NOT NULL DEFAULT 0,
    is_active INTEGER NOT NULL DEFAULT 1,
    uploaded_by INTEGER REFERENCES users(id) ON DELETE SET NULL,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS site_settings (
    id INTEGER PRIMARY KEY CHECK (id = 1),
    site_name TEXT NOT NULL DEFAULT 'Easy Japanese',
    contact_email TEXT NOT NULL DEFAULT 'info@easyjapanese.com',
    support_phone TEXT,
    social_facebook TEXT,
    social_instagram TEXT,
    social_youtube TEXT,
    social_linkedin TEXT,
    maintenance_mode INTEGER NOT NULL DEFAULT 0,
    notify_admin_on_message INTEGER NOT NULL DEFAULT 1
);

-- One-time password-reset links (forgot password). Only a SHA-256 hash
-- of the token is stored; the link itself is emailed to the user.
CREATE TABLE IF NOT EXISTS password_resets (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    token_hash TEXT NOT NULL UNIQUE,
    expires_at TEXT NOT NULL,
    used_at TEXT,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
