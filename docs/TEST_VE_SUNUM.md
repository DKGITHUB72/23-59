# Test, Dengeleme ve Jüri Sunumu Rehberi

Bu rehber, 3 günlük hackathonun **test** ve **sunum** aşamalarında izlenecek adımları içerir.

---

## 1. Perşembe Akşamı — Mobil Duman Testi (Gün 1)

Amaç: İlk çalışan sürümü (giriş + avatar + oyun motoru + `YAKALA!`) **canlı link üzerinden** birkaç farklı telefonda deneyip büyük sürprizleri ilk günden yakalamak.

### Kontrol Listesi
- [ ] En az **2 farklı telefonda** (mümkünse 1 Android + 1 iOS) canlı GitHub Pages linki açılıyor.
- [ ] Sayfa yatay olarak taşmıyor ve gereksiz kaydırma/yakınlaştırma olmuyor.
- [ ] Takma ad yazıp 8 avatardan biri seçilince klavye kapanıyor ve "Başla" butonu rahatça görünüyor.
- [ ] `YAKALA!` mini oyununda parmakla kontrol akıcı ve tepkili çalışıyor.
- [ ] Süre dolduğunda veya kaybedildiğinde `+3 sn` ceza doğru ekleniyor.
- [ ] Konsolda kırmızı hata mesajı görünmüyor.

### Bulunan Sorunlar İçin Kural
- Her hata için GitHub'da **`hata`** şablonuyla yeni bir Issue açın.
- Telefon modelini, tarayıcıyı ve mümkünse ekran görüntüsünü mutlaka ekleyin.

---

## 2. Cuma Akşamı — 5–10 Kişilik Gerçek Oyuncu Testi (Gün 2)

Amaç: Zorluk, `+3 saniye` ceza ve **90 saniye** üst sınırının adil ve eğlenceli olup olmadığını görmek.

### Test Düzeni
- Her oyuncuya açıklama yapmadan sadece **linki/QR kodu** verin ve sessizce izleyin.
- Mümkünse 5–10 farklı kişiden en az 1 tam tur oynamalarını isteyin.

### Kayıt Tablosu (Test Sırasında Doldurun)

| Oyuncu | Bitiş Süresi / Kaldığı Çan | En Çok Takıldığı Oyun | Çok Kolay Oyun | Yorum / Tek Kelime His |
| --- | --- | --- | --- | --- |
| 1 | | | | |
| 2 | | | | |
| 3 | | | | |
| 4 | | | | |
| 5 | | | | |

### Oyunculara Sorulacak 5 Kısa Soru
1. Hangi oyunda **ne yapacağını anlamadın**?
2. Hangi oyun **çok zor** veya **çok kolay** geldi?
3. **5 saniye** süre ve **+3 saniye** ceza adil hissettirdi mi?
4. **2026'nın ara laflarını** okuyacak vaktin oldu mu, komik geldi mi?
5. Tekrar oynayıp **sıralamada yükselmeyi** ister miydin?

### Dengeleme Kriteri
- Test edenlerin çoğu 90 saniyede **hiç bitiremiyorsa** → zorluk hedeflerini gevşetin veya 2. tur hızını düşürün.
- Çoğu kişi 30–35 saniyede hatasız bitiriyorsa → 2. tur zorluklarını artırın.
- Bir oyunda herkes ne yapacağını karıştırıyorsa → komutun yanındaki kısa ipucunu netleştirin.

---

## 3. Cumartesi — Özellik Dondurma (Feature Freeze)

- **Kural:** Cumartesi günü **yeni özellik ve yeni mini oyun eklenmez.**
- Yalnızca şunlar yapılır:
  1. Cuma testinden çıkan kritik hataları düzeltmek.
  2. Zorluk ve süre dengesini ayarlamak.
  3. Mobil görünüm ve okunabilirlik cilası yapmak.
  4. Büyük ekran sıralama görünümünü ve QR kodu hazırlamak.
  5. Jüri sunumu provası ve teslim.

---

## 4. Jüri Sunumu Akışı (Canlı QR Demo)

### Hazırlık (Sunumdan 30 Dk Önce)
- [ ] Büyük ekranda (projeksiyon) **`23:59` Canlı Sıralama & Kürsü** ekranı açık.
- [ ] Test sırasında girilen gereksiz/uygunsuz deneme kayıtları Supabase panelinden temizlendi (veya istenirse demo için sıfırlandı).
- [ ] Jüri ve izleyicilerin kolayca okutabileceği **büyük QR kod** hazır (canlı GitHub Pages adresine gidiyor).
- [ ] Takımdan **1 kişi** moderasyon için Supabase **Table Editor** panelini açık tutuyor.

### Önerilen 3–4 Dakikalık Sunum Sırası
1. **Hikâye ve Problem (30 sn):** *"Yılbaşı gecesi 2026 saati 23:59'da durdurdu. Yeni yılı getirmek için 12 çan gerekiyor."*
2. **Canlı Deneyim (90–120 sn):** Jüriye QR kodu gösterin; telefonlarından girip avatar seçsinler ve oynasınlar. Büyük ekranda canlı sıralama güncellenirken kürsüyü gösterin.
3. **Nasıl Yaptık & Tasarım Kararları (45 sn):** 3 gün, 3 kişi, tek bir mini oyun sözleşmesiyle paralel geliştirme, herkese aynı sıra (adil yarış) ve mobil öncelikli tasarım.
4. **Kapanış (15 sn):** Kazananı tebrik edin ve yarışma sonrası planı (Kahoot tarzı eşzamanlı odalar, yeni oyunlar) kısaca paylaşın.

---

## 5. Sunum B Planı (İnternet veya API Sorunu Olursa)

- **Salon interneti yavaşsa:** Bir telefonun mobil erişim noktasını (hotspot) yedek olarak hazır tutun.
- **Supabase bağlantısı anlık kesilirse:** Oyun yine de oynanabilir olmalı; sıralama kaydedilemezse ekranda nazik bir uyarı gösterin ve **yerel ekran görüntüsü / önceden kaydedilmiş 30–40 saniyelik demo videosunu** yedek olarak bilgisayarınızda hazır bulundurun.
- **Kimse QR okutamazsa:** Kısa ve kolay yazılabilir bir linki (veya slayt üzerinde büyük URL'yi) gösterin ve takım içinden 1 kişi büyük ekranda canlı bir tur oynasın.
