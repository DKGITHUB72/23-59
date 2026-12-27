# Mimari, Dosya Haritası ve Mini Oyun Kontratı

Bu doküman, 3 kişinin aynı anda çakışma yaşamadan geliştirme yapabilmesi için önerilen sade yapıyı ve ortak kuralları açıklar. **Burada örnek kod yoktur**; tüm sorumluluklar ve girdi/çıktı sözleşmeleri düz metin olarak tanımlanmıştır.

---

## 1. Önerilen Teknoloji Seçimi

- **Ön yüz:** Düz HTML + CSS + Vanilla JavaScript (ES Modules)
- **Canlı sıralama:** Supabase (ücretsiz katman)
- **Yayınlama (Hosting):** Vercel (ücretsiz Hobby planı — yalnızca `main` branch canlı yayına çıkar)

**Neden bu seçim?**
- Derleyici (build tool), paket yöneticisi veya sunucu kurulumu gerektirmez.
- Vercel düz HTML/CSS/JS projeyi hiç ayar gerektirmeden yayınlar; yalnızca `main` branch canlıya çıkacak şekilde ayarlanır.
- Acemi bir ekip 3 günde zamanını kurulum sorunlarına değil, oyuna harcar.

> Takım kendi arasında daha iyi bildiği başka bir araç seçerse bu dokümanı güncellemeyi unutmayın.

---

## 2. Çakışma Önleyen Klasör ve Dosya Haritası

| Yol | Sorumluluk | Ana Sorumlu |
| --- | --- | --- |
| `index.html` | Ana sayfa kabuğu ve ekran alanlarının (giriş, oyun, ara ekran, kazanma, kaybetme, sıralama/kürsü) yerleşimi | Üye 1 & Üye 3 |
| `styles/main.css` | Ortak renkler, yazı tipleri, mobil uyumlu düzen, buton stilleri ve tema | Üye 3 |
| `js/main.js` | Uygulama başlangıcı; ekranlar arası geçiş akışını başlatır ve oyun motorunu sıralama modülüne bağlar | Üye 1 |
| `js/engine.js` | 12 çanlık tur yönetimi, 5 sn geri sayım, +3 sn ceza, 90 sn toplam süre sınırı ve oyunlar arası geçişler | Üye 1 |
| `js/config.js` | Sabit ayarlar: oyun sırası (tam sürüm 6×2 ve B planı 4×3), süreler, ceza değeri, 8 avatar listesi ve 2026'nın ara lafları | Üye 1 & Üye 3 |
| `js/leaderboard.js` | Supabase'e skor gönderme, sıralamayı çekme, ilk 3 kürsü verisini ve canlı güncellemeyi sağlama | Üye 3 |
| `js/games/yakala.js` | **YAKALA!** mini oyunu (P0) | Üye 2 |
| `js/games/kes.js` | **KES!** mini oyunu (P0) | Üye 2 |
| `js/games/durdur.js` | **DURDUR!** mini oyunu (P0) | Üye 1 |
| `js/games/kov.js` | **KOV!** mini oyunu (P0) | Üye 2 |
| `js/games/kap.js` | **KAP!** mini oyunu (P1) | Üye 1 |
| `js/games/kac.js` | **KAÇ!** mini oyunu (P1) | Üye 2 |
| `assets/` | Avatar görselleri (veya emoji/SVG tercih edilirse ilgili dosyalar), 2026 karakteri ve varsa sesler | Üye 3 |

---

## 3. Mini Oyun Standart Sözleşmesi (Kontrat)

Tüm mini oyunların motorla sorunsuz çalışması için **aynı sözleşmeye** uyması zorunludur. Böylece yeni bir oyun eklendiğinde veya bir oyun değiştirildiğinde `engine.js` bozulmaz.

### Her mini oyunun dışa sunduğu bilgiler

| Alan | Açıklama |
| --- | --- |
| **Kimlik (id)** | Oyunun benzersiz kısa adı (ör. `yakala`, `kes`, `durdur`, `kov`, `kap`, `kac`) |
| **Komut kelimesi** | Ekranda büyük görünecek tek kelimelik emir (ör. `YAKALA!`, `KES!`, `DURDUR!`, `KOV!`, `KAP!`, `KAÇ!`) |
| **Kısa ipucu (isteğe bağlı)** | Gerekirse en fazla 3–4 kelimelik yönlendirme (ör. *"Bozuk kabloyu kes"*) |
| **Başlatma işlevi** | Oyun motoru tarafından çağrılır ve aşağıda listelenen girdileri alır |

### Oyun motorunun mini oyuna verdiği girdiler

| Girdi | Ne işe yarar? |
| --- | --- |
| **Oyun alanı (`container`)** | Mini oyunun kendi elemanlarını içine çizeceği boş DOM alanı |
| **Zorluk seviyesi (`difficulty`)** | `1` (ilk geliş — daha rahat) veya `2` (ikinci geliş — daha hızlı/zor) |
| **Süre limiti (`timeLimitMs`)** | Maksimum süre: **5000 ms (5 saniye)** |
| **Süreyi durdurma (`sureyiDurdur`)** | İsteğe bağlı. Oyuncu hamlesini bitirince süreyi dondurur; oyun sonucu kısaca gösterip ardından `onWin` ya da `onLose` çağırır |
| **Kazanma bildirimi (`onWin`)** | Oyuncu hedefi başarınca oyun tarafından **en fazla bir kez** çağrılır |
| **Kaybetme bildirimi (`onLose`)** | Oyuncu hata yapınca oyun tarafından **en fazla bir kez** çağrılır |

### Mini oyunun temizlik sorumluluğu

- Oyun motoru, **süre dolduğunda** veya **tur bittiğinde** mini oyundan dönen **`cleanup` (temizleme) işlevini** çağırır.
- `cleanup` işlevi şunları yapmalıdır:
  1. Çalışan tüm zamanlayıcıları ve animasyon döngülerini durdurmak.
  2. Eklenen tıklama/dokunma/klavye dinleyicilerini kaldırmak.
  3. Oyun alanındaki geçici elemanları temizlemek.
- Bir mini oyun **sonucunu birden fazla kez** bildirmemelidir (ör. hem `onWin` hem `onLose` aynı anda tetiklenemez).
- Süre takibi ve `+3 saniye` ceza uygulaması **oyun motorunun** sorumluluğundadır; mini oyunlar kendi kendine ceza eklemez veya sıralamaya veri göndermez.

---

## 4. Adil Yarış ve 12 Çan B Planı

- Her oyuncu **aynı sabit sırayı** oynar; rastgele oyun seçimi yoktur.
- **Tam Sürüm (P1 — 6×2 düzeni):**
  - Çan 1–6: `YAKALA` → `KES` → `DURDUR` → `KOV` → `KAP` → `KAÇ` (Zorluk 1)
  - Çan 7–12: `YAKALA` → `KES` → `DURDUR` → `KOV` → `KAP` → `KAÇ` (Zorluk 2)
- **B Planı (P0 — 4×3 düzeni, zaman yetişmezse):**
  - Çan 1–4: `YAKALA` → `KES` → `DURDUR` → `KOV` (Zorluk 1)
  - Çan 5–8: `YAKALA` → `KES` → `DURDUR` → `KOV` (Zorluk 2)
  - Çan 9–12: `YAKALA` → `KES` → `DURDUR` → `KOV` (Zorluk 2, daha sıkı hedef)
- Kaybedilen her mini oyun için toplam süreye **+3 saniye** ceza eklenir ve **aynı mini oyun** tekrar oynanır.
- Toplam süre (cezalar dahil) **90 saniyeyi** geçtiği anda tur biter ve kaybetme ekranı açılır.

---

## 5. Mobil Uyumluluk Kuralları

Oyun ağırlıklı olarak telefondan (QR kodla) oynanacaktır. Her ekran ve mini oyun şu kontrollerden geçmelidir:

- **En küçük genişlik:** `360px` ekran genişliğinde yatay kaydırma (scroll) oluşmamalıdır.
- **Dokunma alanı:** Tıklanabilir her buton ve oyun nesnesi en az **48×48 piksel** olmalıdır.
- **Dokunma olayları:** Sadece fare hareketine bağlı mekanik yapmayın; dokunmatik ekranlarda (`pointer` veya `touch` olayları) rahat çalışmalıdır.
- **İstenmeyen yakınlaştırma / kaydırma:** Hızlı dokunulan oyunlarda (`KOV!`, `YAKALA!`) yanlışlıkla sayfa yenileme, metin seçimi veya çift dokunmayla yakınlaştırma engellenmelidir.
- **Okunabilirlik:** Komut kelimesi (`YAKALA!`, `KES!` vb.) tek bakışta okunacak kadar büyük ve yüksek kontrastlı olmalıdır.
- **Kalan süre ve çan göstergesi:** Oyuncu parmağıyla oyun alanını kapatırken üstteki çan sayısını ve 5 sn / 90 sn süreyi net görebilmelidir.
