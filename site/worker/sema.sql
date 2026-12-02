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
