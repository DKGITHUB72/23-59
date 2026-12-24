# 23:59 — 3 Günlük Yılbaşı Hackathonu

**23:59**, 5 saniyelik komik mini oyunlarla gitmek istemeyen **2026**'yı kovup **2027**'yi getirdiğin, mobil öncelikli bir web oyunudur.

Yılbaşı gecesi herkes geri sayıma hazır, ama 2026 saati 23:59'da durdurur. Yeni yılın gelmesi için saatin **12 kez** çalması gerekir. Oyuncu linki açar veya QR kodu okutur, takma adını yazar, avatarını seçer ve yarışır. Herkes aynı oyunları aynı sırayla oynar; en kısa sürede bitiren kürsüye çıkar!

> **Bu repo bir dokümantasyon ve görev yönetim başlangıcıdır.** Mentör kuralı gereği repoda hazır uygulama kodu bulunmaz; tüm oyun kodu takım tarafından 3 gün içinde geliştirilecektir.

---

## Temel Oyun Kuralları

| Kural | Değer |
| --- | --- |
| Toplam hedef | 12 çan (12. çanda 2026 kapı dışarı edilir) |
| Oyun başına süre | En fazla **5 saniye** (erken bitiren hemen sonrakine geçer) |
| Hata / süre aşımı cezası | Süreye **+3 saniye** eklenir ve oyun tekrar denenir |
| Üst süre sınırı | Cezalar dahil **90 saniye** |
| Kaybetme ekranı | *"2026'da kaldın. Ocak'ta tekrar dene. Pardon, senin için Ocak yok."* |
| Giriş | Üyelik ve indirme yok — takma ad + 8 hazır yılbaşı avatarı |
| Adil yarış | Herkes aynı mini oyunları aynı sabit sırayla oynar |

---

## 3 Günlük Takvim

Teslim tarihi: **26 Aralık 2026 Cumartesi, 23:59**

| Gün | Tarih | Ana Hedef |
| --- | --- | --- |
| **Gün 1** | 24 Aralık Perşembe | Klasör yapısı, oyun iskeleti, giriş/avatar ekranı, ilk mini oyun (`YAKALA!`), Vercel canlı yayın ve mobil duman testi |
| **Gün 2** | 25 Aralık Cuma | Kalan P0 ve P1 mini oyunlar, 2026 karakteri/lafları, kazanma/kaybetme ekranları, Supabase canlı sıralama/kürsü ve akşam 4 kişilik oyuncu testi |
| **Gün 3** | 26 Aralık Cumartesi | Özellik dondurma (yeni özellik yok!), dengeleme ve kritik hata düzeltmeleri, jüri büyük ekran sıralama modu, QR kod ve final sunumu |

---

## 3 Kişilik Rol Dağılımı

| Rol | Etiket | Sorumluluk Alanı |
| --- | --- | --- |
| **Üye 1 (Çekirdek) — @cerendalgali** | `rol:uye-1-cekirdek` | Klasör yapısı, Vercel canlı yayın, 12 çanlık oyun motoru, 5 sn/90 sn sayaç ve +3 sn ceza mantığı, `DURDUR!` ve `KAP!` mini oyunları, tur entegrasyonu |
| **Üye 2 (Mini Oyunlar) — @OdIye24** | `rol:uye-2-minigames` | `YAKALA!`, `KES!`, `KOV!` ve `KAÇ!` mini oyunları, zorluk seviyeleri (1. ve 2. geliş), mobil dokunmatik akıcılık |
| **Üye 3 (Arayüz & Sıralama) — (3. üye katılınca atanacak)** | `rol:uye-3-arayuz-siralama` | Takma ad ve 8 avatar seçim ekranı, 2026 karakteri ve ara laflar, kazanma/kaybetme ekranları, Supabase canlı sıralama tablosu ve ilk 3 kürsüsü, jüri büyük ekran görünümü ve QR kod |
| **Tüm Takım** | `rol:tum-takim` | Yerel kurulum, mobil duman testi, 4 kişilik oyuncu testi ve jüri sunumu |

### Mentör Çalışma Kuralı

Mentör **kod yazmaz**; şu konularda takıma destek olur:
- Öncelik belirleme ve kapsam koruma (P0 bitmeden P1/P2'ye geçilmez).
- Pull Request (PR) inceleme, görev akışı ve Kanban takibi.
- **20 dakika kuralı:** Bir görevde 20 dakikadan fazla takılırsanız kartı `Blocked (Mentör)` sütununa çekin, `blocked-mentor` etiketi ekleyin ve mentöre yazın.

---

## Kapsam Kalkanı (Öncelik Sırası)

1. **`oncelik:p0-kritik` — Olmazsa Olmaz MVP:** Takma ad + 8 avatar, oyun motoru, 4 temel mini oyun (`YAKALA!`, `KES!`, `DURDUR!`, `KOV!`), 2026 lafları, kazanma/kaybetme ekranları ve canlı sıralama. *(B Planı: Sadece bu 4 oyun yetişirse her biri 3'er kez gelerek 12 çanı tamamlar.)*
2. **`oncelik:p1-tam-surum` — Tam İlk Sürüm:** `KAP!` ve `KAÇ!` mini oyunları eklenerek **6 mini oyun × 2 zorluk** (12 çan) tamamlanır.
3. **`oncelik:p2-vakit-kalirsa` — Vakit Kalırsa:** Ses efektleri (sessize alma butonuyla) ve paylaşılabilir sonuç kartı.

---

## Proje Rehberleri ve Bağlantılar

- [CONTRIBUTING.md](./CONTRIBUTING.md) — Acemiler için adım adım Git, Branch, PR ve Kanban rehberi
- [docs/PROJE_OZETI.md](./docs/PROJE_OZETI.md) — Orijinal proje önerisinin yapılandırılmış özeti ve risk tablosu
- [docs/MIMARI_VE_KONTRAT.md](./docs/MIMARI_VE_KONTRAT.md) — Dosya sorumluluk haritası, mini oyun standart sözleşmesi ve mobil kurallar
- [docs/DEPLOY_VE_SUPABASE.md](./docs/DEPLOY_VE_SUPABASE.md) — Vercel canlı yayın ve Supabase sıralama kurulum rehberi
- [docs/TEST_VE_SUNUM.md](./docs/TEST_VE_SUNUM.md) — Mobil test, 4 kişilik oyuncu testi ve jüri sunum planı

### Canlı Web Adresi & GitHub Takip Alanları

- **Canlı Web Adresi (Vercel — `main`):** https://2359-game.vercel.app *(şu an sıfır kod olduğu için `index.html` eklenene kadar 404 döner; `test → main` merge edildiği anda canlı oyun açılır)*
- **Staging Adresi (`test` branch):** https://2359-game-staging.vercel.app *(geliştirme ve test için; canlıya dokunmaz)*
- **Branch Yapısı:** **`test`** geliştirme/staging (`2359-game-staging.vercel.app`), **`main`** canlı (`2359-game.vercel.app`) içindir; `gorev/*` branch'leri Vercel'i tetiklemez. Görev PR'ları `test` branch'ine, canlıya çıkışlar `test → main` PR'ı ile açılır.
- **Görevler (Issues):** [DKGITHUB72/23-59/issues](https://github.com/DKGITHUB72/23-59/issues)
- **Kilometre Taşları (Milestones):** [DKGITHUB72/23-59/milestones](https://github.com/DKGITHUB72/23-59/milestones)
- **Kanban Panosu (Projects):** [23:59 — 3 Günlük Hackathon Kanban](https://github.com/users/DKGITHUB72/projects/1)
