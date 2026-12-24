# Canlı Yayın (Vercel) ve Supabase Sıralama Rehberi

Bu rehber, **23:59** oyununu internete açmak ve canlı sıralama tablosunu kurmak için izlenecek adımları kod yazmadan açıklar.

---

## 1. Canlı Yayın & Staging (Vercel — Kurulum Tamamlandı)

Vercel bağlantısı ve deploy kuralları **mentör tarafından ayarlanmıştır**. Takımın Vercel paneline girmesine gerek yoktur.

- **Canlı Adres (`main`):** https://2359-game.vercel.app
- **Staging Adresi (`test`):** https://2359-game-staging.vercel.app
- **Nasıl çalışır?**
  1. Tüm geliştirme ve görev PR'ları **`test`** branch'inde yapılır (`test` yalnızca **staging** adresini günceller, canlıya dokunmaz; `gorev/*` branch'leri Vercel'i tetiklemez).
  2. Canlıya çıkılacak sürüm hazır olduğunda **`test → main`** PR'ı açılır ve mentör tarafından onaylanıp merge edilir.
  3. Merge sonrası **10–20 saniye içinde** https://2359-game.vercel.app otomatik güncellenir.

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

- [ ] Canlı Vercel adresi hem bilgisayarda hem mobilde hatasız açılıyor.
- [ ] Test skoru gönderildiğinde `scores` tablosuna düşüyor ve sıralamada görünüyor.
- [ ] Süreye göre **küçükten büyüğe** (en hızlı 1. sırada) sıralanıyor.
- [ ] İlk 3 oyuncu kürsüde avatarı, takma adı ve süresiyle doğru görünüyor.
- [ ] `scores` tablosunda RLS açık; UPDATE ve DELETE dışarıdan kapalı.
- [ ] Repoda hiçbir **Service Role Key** veya kişisel şifre bulunmuyor.
