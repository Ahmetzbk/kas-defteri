/* The legal pages (privacy, about) and the feedback sheet. */
import { $, ek, D, tabaka } from './ortak.js';
import { gonderAcik } from './olay.js';
import { yedekHtml, yedekKur } from './yedek.js';
import { t } from './dil.js';

const SAKLA = 'kd-site';

export function gizlilik() {
  ek.innerHTML = `<section class="ekran"><div class="blok genis"><h1>${t('Gizlilik')}</h1><p class="sol">${t('Kısaca: verin bu cihazda kalır. Biz toplamıyoruz.')}</p></div>
  <div class="blok genis"><h2>${t('Cihazında kalanlar')}</h2>
  <p>${t('Hesap açmazsan şunlar yalnızca bu tarayıcıda saklanır ve hiçbir yere gönderilmez:')}</p>
  <ul class="yz"><li>${t('Sorulara verdiğin cevaplar: seviye, hedef, ağrıyan bölge, yaş, hamilelik, kalp ve ameliyat sorusu')}</li><li>${t('Programın ve antrenman kayıtların')}</li><li>${t('Kilo kayıtların ve notların')}</li></ul>
  <p>${t('Tarayıcı verisini silersen ya da başka bir cihaza geçersen bunlar da gider. Hesap açmadıysan cihazlar arasında eşitleme yok, bunun için yedek dosyası var.')}</p></div>
  <div class="blok genis"><h2>${t('Hesap açarsan')}</h2>
  <p>${t('Hesap isteğe bağlıdır. Açarsan e-posta adresin, şifrenin özeti (şifrenin kendisi değil) ve yukarıdaki verin (cevapların dahil) Cloudflare üzerindeki veritabanımızda saklanır. Böylece başka bir cihazda giriş yapınca hepsi gelir. Yarım kalan antrenman yalnız o cihazda kalır.')}</p>
  <p>${t('Bunları yalnız senin için saklarız. Kimseyle paylaşmayız, reklam için kullanmayız. Çok sayıda yanlış şifre denemesini durdurmak için e-postanın ve IP adresinin karıştırılmış bir özeti en çok bir gün tutulur.')}</p>
  <p>${t('Hesabını ve sunucudaki bütün verini <a href="#hesap">Hesap</a> sayfasından istediğin an silebilirsin. Şifre sıfırlama henüz yok, bu yüzden yedek dosyası almayı unutma.')}</p></div>
  <div class="blok genis"><h2>${t('Verin senin')}</h2>
  ${yedekHtml()}
  <div class="kumanda"><button class="dug ikn" id="sil">${t('Bu cihazdaki verimi sil')}</button></div>
  <p class="kck sol">${t('Yedek dosyası JSON biçimindedir, bize gönderilmez. Silme geri alınamaz.')}</p></div>
  <div class="blok genis"><h2>${t('Neleri anonim sayıyoruz')}</h2>
  <p>${t('Sitenin işe yarayıp yaramadığını görmek için sadece şu olayların sayısını tutuyoruz:')}</p>
  <ul class="yz"><li>${t('Siteyi açma')}</li><li>${t('Program ekranına bakma')}</li><li>${t('Antrenmanı başlatma ve bitirme')}</li><li>${t('Bir harekete bakma')}</li><li>${t('Gelişim ekranına bakma')}</li></ul>
  <p>${t('Bunlar günlük toplamdır. Sayılar kimliğe, IP adresine, cihaz bilgisine ya da cevaplarına bağlanmaz. Tarayıcın "Takip Edilmeyi Reddet" (Do Not Track) gönderiyorsa hiçbir sayım gönderilmez.')}</p></div>
  <div class="blok genis"><h2>${t('Barındırma')}</h2>
  <p>${t('Site Cloudflare üzerinde yayınlanır. Sayfayı sana ulaştırırken Cloudflare, bağlantı kurmak için IP adresini işler. Bunu biz görmeyiz ve saklamayız.')}</p>
  <p>${t('Çerez kullanmıyoruz. Reklam yok. Üçüncü taraf yazı tipi ya da izleyici yok, yazı tipleri bu siteden gelir.')}</p></div>
  <div class="blok genis"><h2>${t('Görüş yazarsan')}</h2>
  <p>${t('Puanın ve yazdığın metin, sadece günün tarihiyle saklanır. Kim olduğun kaydedilmez. Lütfen kimliğini ya da sağlık bilgini yazma.')}</p>
  <div class="kumanda"><button class="dug ikn" data-gorus>${t('Görüş yaz')}</button></div></div>
  <div class="blok genis"><h2>${t('Yapay zeka özellikleri')}</h2>
  <p>${t('Antrenman özeti için bitirdiğin antrenmanın sayıları (hareketler, setler, kilolar, geçen seferle farkı) bir yapay zeka hizmetine gönderilir: Google Gemini ya da Anthropic Claude. Adın, e-postan ve cevapların gönderilmez.')}</p>
  <p>${t('Fotoğraftan kalori için çektiğin fotoğraf aynı hizmete gönderilir. Biz fotoğrafı saklamayız. Fotoğrafta yüz ya da kişisel bilgi olmamasına dikkat et.')}</p>
  <p>${t('Google Gemini’nin ücretsiz sürümünde Google gönderilen içeriği ürünlerini geliştirmek için kullanabilir ve bu içeriği insanlar okuyabilir. Avrupa Ekonomik Alanı, İsviçre ve Birleşik Krallık’ta bu sürüm kullanılmaz. Kötüye kullanımı önlemek için IP adresinin yalnızca özetini (kendisini değil) bir gün tutarız.')}</p></div></section>`;
  $('#sil').onclick = () =>
    tabaka(t('Veri silinsin mi?'), `<p>${t('Programın, antrenman kayıtların, kilo ve notların bu cihazdan silinir. Geri gelmez.')}</p><p class="kck sol">${t('Hesabına giriş yaptıysan bu cihazda oturumun da kapanır. Hesabındaki verin kalır.')}</p><button class="dug tam" data-e>${t('Evet, sil')}</button><button class="dug ikn tam" data-v>${t('Vazgeç')}</button>`, (d, kapat) => {
      $('[data-v]', d).onclick = kapat;
      $('[data-e]', d).onclick = () => {
        try {
          localStorage.removeItem(SAKLA);
          localStorage.removeItem('kd-hesap'); // this device's session too; the account's copy stays
        } catch {}
        location.replace(location.pathname + location.search);
      };
    });
  yedekKur(ek);
}

export function hakkinda() {
  ek.innerHTML = `<section class="ekran"><div class="blok genis"><h1>${t('Hakkında')}</h1><p class="sol">${t('Kas Defteri bir deneme sürümüdür. Hâlâ geliştiriyoruz.')}</p></div>
  <div class="blok genis"><h2>${t('Önemli bilmen gerekenler')}</h2>
  <ul class="yz"><li>${t('Programları yapay zekâ değil, sabit kurallar hazırlar. Aynı cevaplar hep aynı programı verir.')}</li><li>${t('Bu bir tıbbi tavsiye değildir. Bir hastalığın, hamileliğin ya da ağrın varsa başlamadan önce doktoruna danış.')}</li><li>${t('Uygulama 18 yaş ve üzeri içindir.')}</li><li>${t('Göğsünde ağrı, baş dönmesi ya da nefes darlığı olursa hemen bırak ve yardım al.')}</li><li>${t('Açıklama metinlerini henüz bir antrenör kontrol etmedi. Hata görürsen bize yaz.')}</li></ul>
  <div class="kumanda"><button class="dug ikn" data-gorus>${t('Görüş yaz')}</button></div></div>
  <div class="blok genis"><h2>${t('Programlar neye dayanıyor')}</h2>
  <p class="sol">${t('Aşağıdakiler kısa özetlerdir. Sayılar yuvarlaktır, her araştırmanın tamamını anlatmaz.')}</p>
  <div class="hata"><div><b>${t('ACSM 2026 duruş bildirisi')}</b>${t('Kas büyümesi için kas başına haftada yaklaşık 10 set iyi bir hedeftir. Her kasa haftada en az 2 kez çalışmak önerilir.')}</div>
  <div><b>${t('Schoenfeld ve arkadaşları, 2017')}</b>${t('Haftalık set sayısı arttıkça kas büyümesi de artıyor. Haftada 10 ve üzeri set, daha azından daha çok büyüme veriyor.')}</div>
  <div><b>${t('Pelland ve arkadaşları')}</b>${t('Dolaylı çalışan kas için set yarım sayılır. Set arttıkça kazanç artar ama her yeni set biraz daha az kazandırır.')}</div>
  <div><b>${t('Weakley ve arkadaşları, süperset derlemesi')}</b>${t('Süpersetler antrenman süresini kısaltır. Aynı iş yapıldığında kazanç benzer kalır.')}</div></div></div>
  <div class="blok genis"><h2>${t('Emeği geçenler')}</h2>
  <p>${t('Vücut modeli MakeHuman ile yapıldı, CC0 lisanslıdır. Yazı tipleri Gabarito ve Figtree, SIL OFL lisanslıdır ve bu siteden sunulur.')}</p>
  <p><a href="#gizlilik">${t('Gizlilik')}</a></p></div></section>`;
}

/* the feedback sheet: a score, some words, and nothing else about the person */
export function gorusAc() {
  tabaka(
    t('Görüşün'),
    `<p class="sol">${t('Ne düşünüyorsun? Kimliğini ya da sağlık bilgini yazma.')}</p>
  <div class="kal"><span>${t('Puan ver')}</span><div>${[1, 2, 3, 4, 5].map((n) => `<button data-p="${n}" aria-pressed="false" aria-label="${t('{n} puan', { n })}">${n}</button>`).join('')}</div></div>
  <label class="gizli" for="gm">${t('Görüşün')}</label><textarea id="gm" rows="4" maxlength="600" placeholder="${t('Neyi sevdin, neyi anlamadın?')}"></textarea>
  <p class="kck sol say"><span id="gs">0</span> / 600</p>
  <button class="dug tam" id="gg" disabled>${t('Gönder')}</button><p class="kck" id="gd" role="status"></p>`,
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
          dur.textContent = t('Bu önizlemede gönderim kapalı.');
          return;
        }
        g.disabled = true;
        let ok = false;
        try {
          const r = await fetch('/gorus', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ puan, metin: m.value.slice(0, 600), ekran: location.hash.slice(1, 40) || 'bugun', en: Math.round(innerWidth) }) });
          ok = r.ok;
        } catch {}
        dur.textContent = ok ? t('Teşekkürler, görüşün bize ulaştı.') : t('Gönderilemedi. Biraz sonra yine dene.');
        if (ok) g.hidden = true;
        else g.disabled = false;
      };
    },
  );
}
