// node test/kalici.test.mjs : the log kept in the app's own file comes back when the phone clears the web view's storage
import assert from 'node:assert/strict';

const mem = new Map();
globalThis.localStorage = { getItem: (k) => (mem.has(k) ? mem.get(k) : null), setItem: (k, v) => mem.set(k, String(v)), removeItem: (k) => mem.delete(k) };
const files = new Map();
let fail = false;
const fakeFs = {
  writeFile: async ({ path, data }) => {
    if (fail) throw new Error('disk full');
    files.set(path, data);
  },
  rename: async ({ from, to }) => {
    files.set(to, files.get(from));
    files.delete(from);
  },
  readFile: async ({ path }) => {
    if (!files.has(path)) throw new Error('no file');
    return { data: files.get(path) };
  },
};
const { kaliciSakla, kaliciGeri, kaliciBosalt, _kaliciDeneme } = await import('../src/kalici.js');
_kaliciDeneme(fakeFs);
const bekle = (ms) => new Promise((r) => setTimeout(r, ms));

/* first start: no file, nothing put back */
assert.equal(await kaliciGeri(), false);

/* a save goes to localStorage (by ortak.js) and, a second later, to the file */
const log1 = JSON.stringify({ gecmis: [{ t: 1, har: [] }] });
localStorage.setItem('kd-site', log1);
kaliciSakla(log1);
assert.equal(files.has('kd-site.json'), false, 'not at once');
await bekle(1100);
assert.equal(JSON.parse(files.get('kd-site.json')).d, log1);
assert.equal(files.has('kd-site.tmp'), false, 'the temp file was renamed');

/* same state on the next start: nothing to do */
assert.equal(await kaliciGeri(), false);

/* the phone cleared the web view: the log comes back */
mem.clear();
assert.equal(await kaliciGeri(), true);
assert.equal(localStorage.getItem('kd-site'), log1);
assert.equal(await kaliciGeri(), false, 'once only, no reload loop');

/* localStorage is newer than the file (the write failed): the old file never overwrites it */
fail = true;
await bekle(5);
const log2 = JSON.stringify({ gecmis: [{ t: 1 }, { t: 2 }] });
localStorage.setItem('kd-site', log2);
kaliciSakla(log2);
await bekle(1100);
assert.equal(await kaliciGeri(), false);
assert.equal(localStorage.getItem('kd-site'), log2);
fail = false;

/* the failed write is kept and goes out on the next flush (the app going to the background) */
await kaliciBosalt();
assert.equal(JSON.parse(files.get('kd-site.json')).d, log2, 'the failed write was tried again');

/* localStorage holds something that does not read: the file is put back */
localStorage.setItem('kd-site', '{half');
assert.equal(await kaliciGeri(), true);
assert.equal(localStorage.getItem('kd-site'), log2);

/* two saves in a row with a flush between: the newest wins */
const log3 = JSON.stringify({ gecmis: [{ t: 3 }] });
kaliciSakla(log2);
const p1 = kaliciBosalt();
kaliciSakla(log3);
await Promise.all([p1, kaliciBosalt()]);
assert.equal(JSON.parse(files.get('kd-site.json')).d, log3, 'newest last');

/* a broken file is never put back */
files.set('kd-site.json', '{"t": 99999999999999, "d": "{broken"}');
mem.clear();
assert.equal(await kaliciGeri(), false);
assert.equal(localStorage.getItem('kd-site'), null);

console.log('all ok');
