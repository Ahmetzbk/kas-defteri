/* The backup: the whole log as one file, saved where the person likes (on a phone: the share sheet, so Drive or a chat),
   and read back on a new phone or a cleared browser. There is no account, so this is how the log moves. */
import { $, D, sakla, tabaka } from './ortak.js';

const SAKLA = 'kd-site';
const GUN = 86400000;
const tarihAdi = (t) => new Date(t).toISOString().slice(0, 10);

/* a nudge when the log has grown and has not been saved for a month */
export const yedekGerek = () => D.gecmis.length >= 4 && Date.now() - (D.yedekT || 0) > 30 * GUN;

export async function yedekIndir() {
  const metin = JSON.stringify({ uyg: 'kas-defteri', surum: 1, t: Date.now(), veri: D });
  const ad = `kas-defteri-yedek-${tarihAdi(Date.now())}.json`;
  const dosya = new File([metin], ad, { type: 'application/json' });
  let oldu = false;
  if (matchMedia('(pointer: coarse)').matches && navigator.canShare?.({ files: [dosya] })) {
    try {
      await navigator.share({ files: [dosya], title: 'Kas Defteri yedeği' });
      oldu = true;
    } catch (e) {
      if (e?.name === 'AbortError') return false;
    }
  }
  if (!oldu) {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(dosya);
    a.download = ad;
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  }
  D.yedekT = Date.now();
  sakla();
  return true;
}

/* read a file: our wrapper, or the plain data the privacy page used to give */
export function yedekCoz(metin) {
  let x;
  try {
    x = JSON.parse(metin);
  } catch {
    return null;
  }
  const v = x?.uyg === 'kas-defteri' ? x.veri : x;
  if (!v || typeof v !== 'object' || !Array.isArray(v.gecmis)) return null;
  return v;
}

export function yedekSec() {
  const g = document.createElement('input');
  g.type = 'file';
  g.accept = '.json,application/json';
  g.onchange = async () => {
    const f = g.files?.[0];
    if (!f) return;
    const v = yedekCoz(await f.text());
    if (!v) return tabaka('Bu dosya açılamadı', '<p>Kas Defteri yedeği değil ya da bozuk. "kas-defteri-yedek" ile başlayan dosyayı seç.</p><button class="dug tam" data-v>Tamam</button>', (d, kapat) => ($('[data-v]', d).onclick = kapat));
    const son = v.gecmis.reduce((a, o) => Math.max(a, o.t || 0), 0);
    tabaka(
      'Yedek geri yüklensin mi?',
      `<p>Bu yedekte <b>${v.gecmis.length} antrenman</b>${v.prog ? `, <b>${v.prog.ad || 'bir program'}</b>` : ''}${v.kilo?.length ? ` ve ${v.kilo.length} kilo kaydı` : ''} var${son ? `, sonuncusu ${new Date(son).toLocaleDateString('tr-TR')}` : ''}.</p>
      <p>Bu cihazdaki kayıtların yerine geçer${D.gecmis.length ? ` (şu an burada ${D.gecmis.length} antrenman var)` : ''}.</p>
      <button class="dug tam" data-e>Geri yükle</button><button class="dug ikn tam" data-v>Vazgeç</button>`,
      (d, kapat) => {
        $('[data-v]', d).onclick = kapat;
        $('[data-e]', d).onclick = () => {
          try {
            localStorage.setItem(SAKLA, JSON.stringify({ ...v, yedekT: Date.now(), tanis: true }));
          } catch {}
          location.replace(location.pathname + location.search + '#bugun');
          location.reload();
        };
      },
    );
  };
  g.click();
}

/* the backup's buttons, for the profile and the privacy page */
export const yedekHtml = () => `<div class="kumanda yedek"><button class="dug ikn" data-yedek-al>Yedeğini indir</button><button class="dug ikn" data-yedek-yukle>Yedekten geri yükle</button></div>
  <p class="kck sol" data-yedek-not>${D.yedekT ? `Son yedek: ${new Date(D.yedekT).toLocaleDateString('tr-TR')}.` : 'Henüz yedek almadın.'} Telefon değiştirince ya da tarayıcı verisi silinince kayıtların bu dosyayla geri gelir.</p>`;
export function yedekKur(k) {
  const al = $('[data-yedek-al]', k);
  if (al)
    al.onclick = async () => {
      if (await yedekIndir()) {
        const n = $('[data-yedek-not]', k);
        if (n) n.textContent = `Son yedek: ${new Date(D.yedekT).toLocaleDateString('tr-TR')}. Dosyayı Drive'a ya da kendine mesaj olarak saklayabilirsin.`;
        $('#yedek-hatir')?.remove();
      }
    };
  const yk = $('[data-yedek-yukle]', k);
  if (yk) yk.onclick = yedekSec;
}
