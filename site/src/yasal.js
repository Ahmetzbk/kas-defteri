/* The legal pages (privacy, about) and the feedback sheet. */
import { $, ek, D, tabaka } from './ortak.js';
import { gonderAcik } from './olay.js';
import { yedekHtml, yedekKur } from './yedek.js';

const SAKLA = 'kd-site';

export function gizlilik() {
  ek.innerHTML = `<section class="ekran"><div class="blok genis"><h1>Gizlilik</h1><p class="sol">Kısaca: verin bu cihazda kalır. Biz toplamıyoruz.</p></div>
  <div class="blok genis"><h2>Cihazında kalanlar</h2>
  <p>Şunlar yalnızca bu tarayıcıda saklanır ve hiçbir yere gönderilmez:</p>
  <ul class="yz"><li>Sorulara verdiğin cevaplar: seviye, hedef, ağrıyan bölge, yaş, hamilelik, kalp ve ameliyat sorusu</li><li>Programın ve antrenman kayıtların</li><li>Kilo kayıtların ve notların</li></ul>
  <p>Tarayıcı verisini silersen ya da başka bir cihaza geçersen bunlar da gider. Cihazlar arasında eşitleme yok, bunun için yedek dosyası var.</p></div>
  <div class="blok genis"><h2>Verin senin</h2>
  ${yedekHtml()}
  <div class="kumanda"><button class="dug ikn" id="sil">Bu cihazdaki verimi sil</button></div>
  <p class="kck sol">Yedek dosyası JSON biçimindedir, bize gönderilmez. Silme geri alınamaz.</p></div>
  <div class="blok genis"><h2>Neleri anonim sayıyoruz</h2>
  <p>Sitenin işe yarayıp yaramadığını görmek için sadece şu olayların sayısını tutuyoruz:</p>
  <ul class="yz"><li>Siteyi açma</li><li>Program ekranına bakma</li><li>Antrenmanı başlatma ve bitirme</li><li>Bir harekete bakma</li><li>Gelişim ekranına bakma</li></ul>
  <p>Bunlar günlük toplamdır. Sayılar kimliğe, IP adresine, cihaz bilgisine ya da cevaplarına bağlanmaz. Tarayıcın "Takip Edilmeyi Reddet" (Do Not Track) gönderiyorsa hiçbir sayım gönderilmez.</p></div>
  <div class="blok genis"><h2>Barındırma</h2>
  <p>Site Cloudflare üzerinde yayınlanır. Sayfayı sana ulaştırırken Cloudflare, bağlantı kurmak için IP adresini işler. Bunu biz görmeyiz ve saklamayız.</p>
  <p>Çerez kullanmıyoruz. Reklam yok. Üçüncü taraf yazı tipi ya da izleyici yok, yazı tipleri bu siteden gelir.</p></div>
  <div class="blok genis"><h2>Görüş yazarsan</h2>
  <p>Puanın ve yazdığın metin, sadece günün tarihiyle saklanır. Kim olduğun kaydedilmez. Lütfen kimliğini ya da sağlık bilgini yazma.</p>
  <div class="kumanda"><button class="dug ikn" data-gorus>Görüş yaz</button></div></div></section>`;
  $('#sil').onclick = () =>
    tabaka('Veri silinsin mi?', '<p>Programın, antrenman kayıtların, kilo ve notların bu cihazdan silinir. Geri gelmez.</p><button class="dug tam" data-e>Evet, sil</button><button class="dug ikn tam" data-v>Vazgeç</button>', (d, kapat) => {
      $('[data-v]', d).onclick = kapat;
      $('[data-e]', d).onclick = () => {
        try {
          localStorage.removeItem(SAKLA);
        } catch {}
        location.replace(location.pathname + location.search);
      };
    });
  yedekKur(ek);
}

export function hakkinda() {
  ek.innerHTML = `<section class="ekran"><div class="blok genis"><h1>Hakkında</h1><p class="sol">Kas Defteri bir deneme sürümüdür. Hâlâ geliştiriyoruz.</p></div>
  <div class="blok genis"><h2>Önemli bilmen gerekenler</h2>
  <ul class="yz"><li>Programları yapay zekâ değil, sabit kurallar hazırlar. Aynı cevaplar hep aynı programı verir.</li><li>Bu bir tıbbi tavsiye değildir. Bir hastalığın, hamileliğin ya da ağrın varsa başlamadan önce doktoruna danış.</li><li>Uygulama 18 yaş ve üzeri içindir.</li><li>Göğsünde ağrı, baş dönmesi ya da nefes darlığı olursa hemen bırak ve yardım al.</li><li>Açıklama metinlerini henüz bir antrenör kontrol etmedi. Hata görürsen bize yaz.</li></ul>
  <div class="kumanda"><button class="dug ikn" data-gorus>Görüş yaz</button></div></div>
  <div class="blok genis"><h2>Programlar neye dayanıyor</h2>
  <p class="sol">Aşağıdakiler kısa özetlerdir. Sayılar yuvarlaktır, her araştırmanın tamamını anlatmaz.</p>
  <div class="hata"><div><b>ACSM 2026 duruş bildirisi</b>Kas büyümesi için kas başına haftada yaklaşık 10 set iyi bir hedeftir. Her kasa haftada en az 2 kez çalışmak önerilir.</div>
  <div><b>Schoenfeld ve arkadaşları, 2017</b>Haftalık set sayısı arttıkça kas büyümesi de artıyor. Haftada 10 ve üzeri set, daha azından daha çok büyüme veriyor.</div>
  <div><b>Pelland ve arkadaşları</b>Dolaylı çalışan kas için set yarım sayılır. Set arttıkça kazanç artar ama her yeni set biraz daha az kazandırır.</div>
  <div><b>Weakley ve arkadaşları, süperset derlemesi</b>Süpersetler antrenman süresini kısaltır. Aynı iş yapıldığında kazanç benzer kalır.</div></div></div>
  <div class="blok genis"><h2>Emeği geçenler</h2>
  <p>Vücut modeli MakeHuman ile yapıldı, CC0 lisanslıdır. Yazı tipleri Gabarito ve Figtree, SIL OFL lisanslıdır ve bu siteden sunulur.</p>
  <p><a href="#gizlilik">Gizlilik</a></p></div></section>`;
}

/* the feedback sheet: a score, some words, and nothing else about the person */
export function gorusAc() {
  tabaka(
    'Görüşün',
    `<p class="sol">Ne düşünüyorsun? Kimliğini ya da sağlık bilgini yazma.</p>
  <div class="kal"><span>Puan ver</span><div>${[1, 2, 3, 4, 5].map((n) => `<button data-p="${n}" aria-pressed="false" aria-label="${n} puan">${n}</button>`).join('')}</div></div>
  <label class="gizli" for="gm">Görüşün</label><textarea id="gm" rows="4" maxlength="600" placeholder="Neyi sevdin, neyi anlamadın?"></textarea>
  <p class="kck sol say"><span id="gs">0</span> / 600</p>
  <button class="dug tam" id="gg" disabled>Gönder</button><p class="kck" id="gd" role="status"></p>`,
    (d) => {
      let puan = 0;
      const g = $('#gg', d);
      const dur = $('#gd', d);
      const m = $('#gm', d);
      d.querySelectorAll('[data-p]').forEach((b) => {
        b.onclick = () => {
          puan = +b.dataset.p;
          d.querySelectorAll('[data-p]').forEach((x) => x.setAttribute('aria-pressed', x === b));
          g.disabled = false;
        };
      });
      m.oninput = () => ($('#gs', d).textContent = m.value.length);
      g.onclick = async () => {
        if (!gonderAcik) {
          dur.textContent = 'Bu önizlemede gönderim kapalı.';
          return;
        }
        g.disabled = true;
        let ok = false;
        try {
          const r = await fetch('/gorus', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ puan, metin: m.value.slice(0, 600), ekran: location.hash.slice(1, 40) || 'bugun', en: Math.round(innerWidth) }) });
          ok = r.ok;
        } catch {}
        dur.textContent = ok ? 'Teşekkürler, görüşün bize ulaştı.' : 'Gönderilemedi. Biraz sonra yine dene.';
        if (ok) g.hidden = true;
        else g.disabled = false;
      };
    },
  );
}
