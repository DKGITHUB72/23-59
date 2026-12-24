# Canlı Yayın (GitHub Pages) ve Supabase Sıralama Rehberi

Bu rehber, **23:59** oyununu internete açmak ve canlı sıralama tablosunu kurmak için izlenecek adımları kod yazmadan açıklar.

---

## 1. GitHub Pages ile Ücretsiz Canlı Yayın (**Aktif Edildi**)

`DKGITHUB72/23-59` reposu için GitHub Pages (`main` branch, `/ (root)`) ayarı **şimdiden etkinleştirilmiştir**.

- **Canlı Adres:** https://dkgithub72.github.io/23-59/
- **Şu an ne görünür?** Repoda henüz `index.html` olmadığı için şimdilik bu rehberin `README.md` sayfası yayınlanır.
- **Oyun nasıl canlıya geçer?** Takım `index.html` dosyasını `main` branch'e merge ettiği anda GitHub Pages **1–2 dakika içinde** siteyi otomatik günceller ve oyun bu adresten tüm telefon ve bilgisayarlarda açılır.

*(İleride kontrol etmek gerekirse: **Settings → Pages → Build and deployment → `main` / `/ (root)`**.)*

### Önemli Not
- GitHub Pages projenizi alt klasör (`/23-59/`) altında yayınlar. Bu yüzden görsel, stil ve modül yollarında **göreli yollar** kullanın (başında `/` olan kök yollar alt klasörde kırılabilir).

---

## 2. Supabase ile Canlı Sıralama Kurulumu

### A. Proje Oluşturma
1. Supabase panelinde ücretsiz bir hesap açıp yeni bir proje oluşturun (proje adı ör. `oyun-2359`).
2. Proje kurulduktan sonra paneldeki **Proje Ayarları → API** bölümünden şu iki değeri not alın:
   - **Project URL**
   - **Anon (Public) Key** (yalnızca tarayıcıdan erişim içindir)

> **Güvenlik Uyarısı:** **Service Role Key** değerini asla repoya yazmayın ve tarayıcı tarafında kullanmayın!

### B. `scores` Tablosu Tasarımı

Supabase'de **Table Editor** üzerinden `scores` adında bir tablo oluşturun ve şu sütunları tanımlayın:

| Sütun Adı | Veri Tipi | Amaç |
| --- | --- | --- |
| `id` | Otomatik artan sayı veya benzersiz kimlik (Primary Key) | Her kayıt için tekil numara |
| `nickname` | Metin (kısa sınır: ör. en fazla 12–16 karakter) | Oyuncunun takma adı |
| `avatar` | Metin | Seçilen 8 avatardan birinin anahtarı/simgesi |
| `duration_ms` | Tam sayı (milisaniye) | Cezalar dahil toplam bitiş süresi (küçük olan üstte sıralanır) |
| `created_at` | Tarih/Saat (varsayılan: şu an) | Kayıt zamanı (aynı sürede eski kayıt önde tutulabilir) |

### C. Güvenlik Kuralları (RLS — Row Level Security)

`scores` tablosunda **RLS mutlaka açık** olmalıdır. Oyuncular sadece skor okuyabilmeli ve yeni skor ekleyebilmelidir:

| İşlem | İzin | Açıklama |
| --- | --- | --- |
| **Okuma (SELECT)** | Herkese açık | Sıralama tablosunu ve büyük ekran kürsüsünü herkes görebilir |
| **Ekleme (INSERT)** | Herkese açık (temel doğrulama ile) | Boş takma ad veya mantıksız süre değerleri (ör. 0 veya negatif ya da 90 saniyeden büyük süre) engellenmelidir |
| **Güncelleme (UPDATE)** | Kapalı | Oyuncular başkasının veya kendi skorunu sonradan değiştiremez |
| **Silme (DELETE)** | Kapalı | Yalnızca takım üyeleri Supabase panelinden uygunsuz kayıtları silebilir |

### D. İstemci Bağlantısı (Build Tool Olmadan)
- Supabase istemci kütüphanesi herhangi bir kurulum veya bundler gerektirmeden **tek bir CDN adresi üzerinden ES Module olarak** doğrudan tarayıcıda içe aktarılabilir.
- Bağlantı mantığı sadece `js/leaderboard.js` dosyasında tutulmalıdır; mini oyunlar Supabase ile doğrudan konuşmaz.

### E. Canlı Güncelleme Seçeneği
Sunum sırasında büyük ekranda sıralamanın kendiliğinden güncellenmesi için iki seçenek vardır:
1. **Basit ve risksiz (önerilen):** Sıralama ekranının her **3–5 saniyede bir** en iyi skorları yeniden çekmesi.
2. **İleri seviye (vakit kalırsa):** Supabase Realtime aboneliği ile her yeni kayıtta anlık yenileme.

### F. Uygunsuz Takma Ad Temizleme Süreci
- Giriş ekranında takma ad karakter sınırı (ör. **en fazla 12–14 karakter**) uygulanır ve boşluklardan oluşan adlar kabul edilmez.
- Takımdan **1 kişi (tercihen Üye 3)** sunum ve test sırasında Supabase **Table Editor** ekranını açık tutar; uygunsuz bir takma ad görülürse ilgili satır panelden anında silinir.

---

## 3. Sunum Öncesi Hızlı Kontrol Listesi

- [ ] GitHub Pages adresi hem bilgisayarda hem mobilde hatasız açılıyor.
- [ ] Test skoru gönderildiğinde `scores` tablosuna düşüyor ve sıralamada görünüyor.
- [ ] Süreye göre **küçükten büyüğe** (en hızlı 1. sırada) sıralanıyor.
- [ ] İlk 3 oyuncu kürsüde avatarı, takma adı ve süresiyle doğru görünüyor.
- [ ] `scores` tablosunda RLS açık; UPDATE ve DELETE dışarıdan kapalı.
- [ ] Repoda hiçbir **Service Role Key** veya kişisel şifre bulunmuyor.
