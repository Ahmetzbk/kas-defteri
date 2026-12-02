# Kas Defteri: herkese açık site planı (2026-11-24, taslak, onay bekliyor)

## Amaç
Yeni başlayan hareketi öğrensin, orta seviye kendine uygun programla çalışsın, ileri seviye ve hoca
gelişimi ölçsün. Türkçe, ücretsiz, telefonda.

Tek cümle: "Hareketi öğren, programını al, hangi kasın geliştiğini gör."

## Kullanıcılar ve gördükleri
| | Yeni başlayan | Düzenli çalışan | İleri seviye / hoca |
|---|---|---|---|
| Ana soru | Nasıl yapılır, nereden başlarım? | Programım iyi mi? | Gelişiyor muyum? |
| Açılış ekranı | Bugünün 5 hareketi, maskot | Sıradaki antrenman | Kas haritası, plato, notlar |
| Dil | "Kaç tekrar daha yapabilirdin?" | Kısa terim + açıklama | RIR, 1TM, kesirli set |
| Harita | 3 renk: az, iyi, çok | 5 kademe | 5 kademe + tablo |
Aynı uygulama; seviye kurulumda sorulur, ayardan değişir.

## Bölümler
1. **Öğren:** hareket kütüphanesi. Kas, alet, seviye, ev/salon süzgeci. Haritada kasa dokun, hareketleri gör.
2. **Hareket sayfası:** maskot animasyonu (döndür, yavaşlat), çalışan kaslar, zorluk, adımlar, nefes, sık hatalar,
   kolayı/zoru, benzer hareketler.
3. **Programım:** hazır şablonlar, kendi programın, yapay zekalı program.
4. **Antrenman:** bugünkü kayıt ekranı, dinlenme sayacı, çevrimdışı.
5. **Gelişim:** kas haritası, güç, tekrar, ölçü, haftalık yapay zeka yorumu.
6. **Hoca modu** (sonra): öğrenci daveti, program gönderme, not.

## Hareket verisi
- İlk sürüm 60 hareket, sonra 150. Alanlar: ad (TR/EN), aile, alet, ortam, zorluk 1-3, kas payları, adımlar,
  hatalar, güvenlik notu, kolay/zor varyant, kaynak, denetleyen.
- Metinler özgün yazılır. Liste kontrolü için free-exercise-db (Unlicense). ExerciseDB GIF'leri kullanılmaz:
  ticari lisansı doğrulanamadı. wger verisi kayıt başına CC-BY-SA; gerekmedikçe kullanılmaz.
- Zorluk = teknik (denge, eklem sayısı, hata riski) puanı, ağırlık değil.
- **Yayın şartı:** 60 hareketin hepsini bir antrenör denetler. Denetlenmeyen hareket yayına çıkmaz.

## Maskot
- Tek 3B karakter, tek iskelet, tarayıcıda canlı çizilir. Hareketler video değil eklem açıları: hareket başına birkaç KB,
  her açıdan görünür, yavaşlar, çalışan kas renkle parlar.
- 10 hareket ailesi (squat, hinge, yatay/dikey itiş, yatay/dikey çekiş, curl, extension, raise, calf/core);
  varyantlar aileden türer. Aletler basit şekillerle çizilir.
- Vücut insan oranlı kalmalı; kimlik başta, renkte ve jestlerde.
- Yapay zeka videosu kullanılmaz: eklem ve tutuş hatası öğretir.
- **Kapı:** 3 hareket (squat, lat pulldown, lateral raise) denemesi onaylanmadan 60'a geçilmez.

## Yapay zeka
- Program: kural motoru güvenli iskeleti kurar (gün, set, alet, sakatlık), Claude yalnız kütüphaneden seçer, sıralar
  ve nedenini anlatır. Çıktı şemaya bağlı; denetleyici geçmeyen program gösterilmez, kural motorunun programı gösterilir.
- Analiz: sayıları kod hesaplar, Claude yorumlar. Haftada bir.
- Kişi başı sınır (ayda 2 program, haftada 1 analiz), aylık toplam harcama tavanı, tavan dolunca kural motoru.
- Güvenlik: 18 yaş altı, gebelik, göğüs ağrısı, yeni ameliyat: program verilmez, uzmana yönlendirilir. Tanı, ilaç ve aşırı
  kalori kısıtı önerilmez.
- Gönderilen: seviye, hedef, alet, set/tekrar sayıları. Gönderilmeyen: ad, e-posta, serbest not (izin verilmedikçe).

### Maliyet tahmini (1.000 aktif kişi, ayda 1 program + 4 analiz; varsayım 6k+4k ve 4k+1,5k token)
| Model | Kişi/ay | 1.000 kişi/ay |
|---|---|---|
| Opus 5.5 | ~0,28 $ | ~285 $ |
| Sonnet 5.5 | ~0,14 $ | ~145 $ |
| Haiku 5.5 | ~0,007 $ | ~7 $ |
Model seçimi kullanıcının. Öneri: aynı 30 örnekte kör karşılaştırma, yeterli çıkan en ucuz model.

## Teknik
- Cloudflare Worker + statik dosyalar + D1. Ücretsiz D1: günde 5 milyon satır okuma, 100 bin yazma, veritabanı 500 MB;
  aşılınca 5 $/ay plan. Workers istek sınırı doğrulanacak.
- Hareket sayfaları önceden üretilmiş HTML (Google bulsun). Uygulama çevrimdışı (service worker, ana ekrana ekle).
- Kayıt önce cihazda, sonra eşitleme. Mevcut hesap.js, govde.js, kas/ aynen taşınır; depo.js'in yalnız bulut kısmı değişir.
- Giriş: Google + e-posta kodu. Şifre saklanmaz.
- Ölçüm: kişisel olmayan sayaçlar (hareket sayfası açma, program kurma, ilk seans, 2. hafta dönüş).

## Hukuk (yayından önce hukukçuya sorulacak)
- Kilo, ölçü, sakatlık sağlık verisi sayılabilir: ayrı açık rıza, aydınlatma metni, indirme ve silme.
- Sunucular (Cloudflare, Anthropic) yurt dışında. Eylül 2024'ten beri açık rıza tek başına düzenli aktarım için yetmiyor;
  standart sözleşme yolu sorulacak.
- Riski azaltan tasarım: kilo, ölçü ve sakatlık varsayılan olarak yalnız cihazda kalır.
- Z-Anatomy görselleri CC BY-SA 4.0: kaynak yazısı kalır.

## Aşamalar
| # | İş | Geçiş şartı |
|---|---|---|
| 1 | Maskot denemesi (3 hareket) + yeni tasarım (3 ekran) | Kullanıcı beğenir |
| 2 | Öğren: 60 hareket, sayfalar, harita ile arama | Antrenör denetledi, 5 yeni başlayan bir hareketi sayfadan öğrendi |
| 3 | Genel defter: kurulum, 5 şablon, 3 seviye dili, çevrimdışı | 10 kişi kendi programını yardımsız kurdu |
| 4 | Üyeliksiz beta, 20 kişi + 1 hoca | 2. haftada en az 8 kişi kayıt giriyor |
| 5 | Üyelik, eşitleme, hukuk metinleri | Hukukçu onayı, silme çalışıyor |
| 6 | Yapay zeka programı ve analizi | 30 örnekte antrenör "veririm" diyor, harcama tavanı çalışıyor |
| 7 | Hoca modu, kadın vücut modeli, mağaza uygulaması | Talep varsa |

## Riskler
- Kapsam: oyun demosundan büyük bir iş. Her aşama tek başına yayınlanabilir tutulur.
- Maskot yanlış teknik öğretir: antrenör denetimi.
- Rakipler: Fitbod (Türkçe yok, ücretsiz katman yok), Hevy (ücretsiz katman, kayıt odaklı), Wellness Project (Türkçe arayüz,
  kas ısı haritası, yapay zeka: en yakın rakip, denenmeli), Fitnest (Türkçe, şablon program). Kaynaklar kısmen rakiplerin
  kendi blogları.
- Z-Anatomy modeli erkek; ücretsiz denk kadın modeli araştırılmadı.

## Kararlar (kullanıcı, 2026-11-24)
1. Kütüphane (Öğren) üyeliksiz açık. 2. Maskot: gerçek insan vücudu, sempatik boğa kafası. 3. Yapay zeka sonraya kaldı; şimdilik
ücretsiz (kural motoru, API yok). 4. Oyunla birlikte yürüyecek, oyun dosyalarına dokunulmaz. 5. Antrenör var, denetim en sonda.
Şu an: 1. aşama demosu.

2026-11-24 gece: 1. asama demosu bitti (site/): iki maskot (Bogac, Selcen), 6 hareket, Ogren / Hareket / Programim / Bugun ekranlari, kural motoru. Kullanici denemesi bekleniyor.

2. sürüm (aynı gece): 12 animasyonlu hareket, bütün ekranlar baştan, Gelişim (kurallarla öneri), not, program düzenleme, hazır programlar, kasa dokunma. Kalan: üyelik, yapay zeka, antrenör modu, 25 hareketin animasyonu, hukuki metinler, gerçek telefon denemesi.

2026-11-25 (2): kullanıcı "insanlar kendi programlarını yüklesin, hareket ekle, arayüzü mobile uygun modern yap" dedi. Kütüphane 123 hareket (veri-ek.js), animasyonlar 12'den artıyor (hareket-a1/a2/a3.js), program yükleme (yukle.js, dosya.js, programyukle.js, ozel.js), yeni tasarım: kobalt sahne, üstüne gelen sayfa, yüzen alt çubuk, Archivo. Her hareket sayfasında Kaydım bölümü (antrenman dışında da set yazılır).
