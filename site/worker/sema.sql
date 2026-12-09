-- Kas Defteri: anonymous counters and feedback. No address, id or user agent is ever stored.
CREATE TABLE IF NOT EXISTS sayac (
  gun TEXT NOT NULL,      -- the day, YYYY-MM-DD (UTC)
  ad TEXT NOT NULL,       -- one of the named events
  n INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (gun, ad)
);
CREATE TABLE IF NOT EXISTS gorus (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  gun TEXT NOT NULL,      -- the day only
  puan INTEGER NOT NULL,  -- 1 to 5
  metin TEXT NOT NULL,    -- at most 600 characters
  ekran TEXT NOT NULL,    -- which screen it was written on
  en INTEGER NOT NULL     -- the window's width in pixels
);
CREATE INDEX IF NOT EXISTS gorus_gun ON gorus (gun);
-- Errors the page hit (POST /hata): the same error on a day is one row with a count. Nothing personal is kept.
CREATE TABLE IF NOT EXISTS hata (
  gun TEXT NOT NULL,      -- the day only
  mesaj TEXT NOT NULL,    -- the message, at most 300 characters
  yer TEXT NOT NULL,      -- file:line:column, without the address
  yigin TEXT NOT NULL,    -- a short stack
  ekran TEXT NOT NULL,    -- which screen
  ortam TEXT NOT NULL,    -- 'web' or 'app'
  n INTEGER NOT NULL,
  PRIMARY KEY (gun, mesaj, yer)
);

-- Accounts (worker/hesap.js). The password is kept only as a PBKDF2 hash, a session only as the SHA-256 of its token.
CREATE TABLE IF NOT EXISTS kullanici (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  eposta TEXT NOT NULL UNIQUE,  -- trimmed, lower case
  tuz TEXT NOT NULL,            -- 16 random bytes, base64
  ozet TEXT NOT NULL,           -- PBKDF2-SHA-256 of the password, base64
  tur INTEGER NOT NULL,         -- PBKDF2 iterations used for this hash
  olusma INTEGER NOT NULL       -- ms since 1970
);
CREATE TABLE IF NOT EXISTS oturum (
  ozet TEXT PRIMARY KEY,        -- SHA-256 of the session token, hex; the token itself is never stored
  kullanici INTEGER NOT NULL,
  bitis INTEGER NOT NULL        -- ms; pushed 90 days ahead as it is used
);
CREATE INDEX IF NOT EXISTS oturum_kullanici ON oturum (kullanici);
CREATE TABLE IF NOT EXISTS veri (
  kullanici INTEGER PRIMARY KEY,
  icerik TEXT NOT NULL,         -- the app's state as JSON, at most 1 MB
  surum INTEGER NOT NULL,       -- goes up by one on every write; a write must name the one it replaces
  t INTEGER NOT NULL
);
CREATE TABLE IF NOT EXISTS deneme (
  anahtar TEXT NOT NULL,        -- 'e:' + hash of an email, 'i:' / 'k:' + hash of an IP address; never the address itself
  t INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS deneme_anahtar ON deneme (anahtar, t);
CREATE INDEX IF NOT EXISTS deneme_t ON deneme (t);
