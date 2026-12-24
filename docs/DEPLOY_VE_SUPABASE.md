# Canlı Yayın (Vercel) ve Supabase Sıralama Rehberi

Bu rehber, **23:59** oyununu internete açmak ve canlı sıralama tablosunu kurmak için izlenecek adımları kod yazmadan açıklar.

---

## 1. Vercel ile Ücretsiz Canlı Yayın (Sadece `main` Etkilesin)

1. [vercel.com](https://vercel.com) adresine gidip GitHub hesabınızla giriş yapın (ücretsiz **Hobby** planı bu hackathon için yeterlidir).
2. **Add New Project** seçin ve **`DKGITHUB72/23-59`** reposunu içe aktarın (**Framework Preset:** `Other`, Build Command boş) → **Deploy** butonuna basın.
3. Oluşan `https://...vercel.app` canlı linkini `README.md` dosyasına ve takım sohbetine ekleyin.

### Sadece `main` Branch Vercel'e Etki Etsin
Geliştirme sırasında `test` ve `gorev/*` branch'lerinin Vercel'i tetiklemesini engellemek için:
1. Vercel Dashboard → Proje → **Settings → Git** bölümüne gidin.
2. **Production Branch** ayarının `main` olduğunu doğrulayın.
3. **Ignored Build Step** ayarını **Only build production** (veya **Custom** olarak `if [ "$VERCEL_ENV" == "production" ]; then exit 1; else exit 0; fi`) şeklinde kaydedin.
4. Bu ayardan sonra `test` ve `gorev/*` branch'lerine yapılan push/PR'lar Vercel'de build almaz; **yalnızca `test → main` birleştirmeleri** canlı siteyi **10–20 saniye içinde** günceller.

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
