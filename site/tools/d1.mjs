/* A stand-in for Cloudflare D1 on node:sqlite (Node 22.5+), for the tests and the dev server (tools/sun.js).
   sahteD1(file = ':memory:') -> { prepare(sql).bind(...).first/all/run, batch([...]), exec(sql) }, as D1 answers them.
   The tables come from worker/sema.sql. */
import { DatabaseSync } from 'node:sqlite';
import { readFileSync } from 'node:fs';

const SEMA = readFileSync(new URL('../worker/sema.sql', import.meta.url), 'utf8');
const duz = (r) => (r ? { ...r } : null);

export function sahteD1(dosya = ':memory:') {
  const db = new DatabaseSync(dosya);
  db.exec(SEMA);
  const ifade = (sql, a = []) => {
    const calis = () => {
      const r = db.prepare(sql).run(...a);
      return { success: true, results: [], meta: { changes: Number(r.changes), last_row_id: Number(r.lastInsertRowid) } };
    };
    return {
      bind: (...b) => ifade(sql, b),
      first: async (sut) => {
        const r = duz(db.prepare(sql).get(...a));
        return r && sut ? r[sut] : r;
      },
      all: async () => ({
        success: true,
        results: db
          .prepare(sql)
          .all(...a)
          .map(duz),
        meta: {},
      }),
      run: async () => calis(),
      calis,
    };
  };
  return {
    db,
    prepare: (sql) => ifade(sql),
    async batch(l) {
      db.exec('BEGIN');
      try {
        const r = l.map((s) => s.calis());
        db.exec('COMMIT');
        return r;
      } catch (e) {
        db.exec('ROLLBACK');
        throw e;
      }
    },
    exec: async (sql) => db.exec(sql),
  };
}
