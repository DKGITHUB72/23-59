# 23:59 — Proje Özeti

Bu doküman, `23 59 proje önerisi.pdf` dosyasındaki fikrin (23 Aralık 2026 · Ceren) hackathon boyunca tek kaynak olarak kullanılabilecek yapılandırılmış Markdown özetidir.

---

## 1. Tek Cümlelik Fikir

**23:59**, 5 saniyelik komik mini oyunlarla gitmek istemeyen **2026**'yı kovup **2027**'yi getirdiğin, bir turu en fazla 90 saniye süren ve Kahoot tarzı canlı sıralamasıyla herkesi yarıştıran bir yılbaşı web oyunudur.

## 2. Hikâye

Yılbaşı gecesi herkes geri sayıma hazır, ama **2026** saati **23:59**'da durduruyor. Yeni yılın gelmesi için saatin **12 kez** çalması gerekiyor.

---

## 3. Nasıl Oynanıyor? (6 Adım)

1. **Gir:** Oyuncu linki açar veya QR kodu okutur, takma adını yazar. Üyelik ve indirme yoktur.
2. **Avatarını seç:** Kardan adam, geyik, penguen, hindi gibi **8 hazır yılbaşı karakterinden** birini alır.
3. **Komutu yap:** Süre başlar ve ekranda `YAKALA!` gibi tek kelimelik bir komut çıkar. Her oyun için en fazla **5 saniye** vardır; erken bitiren hemen sonrakine geçer.
4. **Saati çaldır:** Kazandığın her oyunda saat bir kez çalar. Kaybedersen sürene **3 saniye ceza** eklenir ve oyunu tekrar denersin.
5. **2026'yı kov:** Oyunlar gittikçe zorlaşır, 2026 araya girip laf atar (ör. *"Bir ay daha kalsam?"*). **12. çanda** kapı dışarı edilir ve süren durur.
6. **Sıralamaya gir:** En kısa sürede bitiren birinci olur. İlk üç kürsüye çıkar; diğerleri tabloda avatarı, takma adı ve süresiyle görünür.

- **Adil yarış kuralı:** Herkes aynı oyunları aynı sırayla oynar.
- **Kaybetme (90 sn aşımı) ekranı:** Cezalar dahil **90 saniyede** bitiremeyen oyuncu şu mesajı görür:
  > *"2026'da kaldın. Ocak'ta tekrar dene. Pardon, senin için Ocak yok."*

---

## 4. Mini Oyunlar (6 Adet)

| # | Komut | Görev | Öncelik |
| --- | --- | --- | --- |
| 1 | **YAKALA!** | Düşen süsleri sepete topla | P0 (Kritik) |
| 2 | **KES!** | Işıkları bozan kabloyu bul | P0 (Kritik) |
| 3 | **DURDUR!** | Geri sayımı tam sıfırda yakala | P0 (Kritik) |
| 4 | **KOV!** | Kapıya tutunan 2026'yı hızlı hızlı dokunarak dışarı it | P0 (Kritik) |
| 5 | **KAP!** | Tombalada söylenen sayıya bas | P1 (Tam sürüm) |
| 6 | **KAÇ!** | Teyzenin uzattığı dördüncü tabaktan kurtul | P1 (Tam sürüm) |

---

## 5. Kapsam Sınırları

### İlk Sürümde Olacaklar (Hackathon Hedefi)
- Takma adla giriş ve 8 hazır avatar
- 12 çanlık tur: 6 mini oyun, ikinci gelişlerinde daha zor
- Süre ölçümü ve 3 saniyelik ceza
- 2026 karakteri ve ara lafları
- Kazanma ve kaybetme ekranları
- Süreye göre canlı sıralama tablosu ve ilk üç için kürsü

### Vakit Kalırsa (P2)
- Ses efektleri (sessize alma seçeneğiyle)
- Paylaşılabilir sonuç kartı

### Yarışmadan Sonra (Kapsam Dışı)
- Kahoot gibi kodla girilen ve herkesin aynı anda başladığı odalar
- Yeni mini oyunlar ve avatarlar

---

## 6. Riskler ve Çözümler

| Risk | Çözüm |
| --- | --- |
| İş yetişmez | Önce `YAKALA`, `KES`, `DURDUR` ve `KOV` biter; her biri üç kez gelirse 12 çan yine tamamlanır (B planı) |
| Telefonda akıcı çalışmaz | İlk mini oyun Perşembe günü birkaç farklı telefonda denenir |
| Mini oyunlar birbirine uymaz | Herkes aynı oyun iskeletini (kontratını) kullanır: komut, süre, kazandı veya kaybetti |
| Çok zor veya çok kolay olur | Cuma günü 5–10 kişiye oynatılır; zorluk, ceza ve 90 saniye sınırı ayarlanır |
| Sıralamaya uygunsuz ad yazılır | Takma adlar kısa tutulur, uygunsuz olanlar Supabase panelinden silinir |

---

## 7. Orijinal Çalışma Planı Özeti

1. **Çarşamba akşamı (hazırlık):** Fikir oylaması ve görev paylaşımı.
2. **Perşembe (24 Ara):** Oyun iskeleti öğlene kadar hazır olur. Akşama takma ad/avatar ekranı ve ilk mini oyun biter, site canlıya alınır.
3. **Cuma (25 Ara):** Diğer mini oyunlar, 2026'nın lafları, final ekranları ve sıralama eklenir. Akşam 5–10 kişiye oynatılır.
4. **Cumartesi (26 Ara):** Yeni özellik eklenmez; hatalar düzeltilir, sunum hazırlanır ve teslim edilir.

**Sunum fikri:** Jüri QR kodla girer, avatarını seçip oynar. Bitirenler büyük ekrandaki sıralamada canlı görünür.

---

## 8. İlk Gün Takımca Netleştirilecek Kararlar

- Bu fikirle aynen devam mı, çıkarılacak/değiştirilecek bir nokta var mı?
- Teslim tarihi **26 Aralık Cumartesi 23:59** kesin mi?
- Hangi mini oyunu kim yapacak? (Başlangıç önerisi Issue'larda verilmiştir, takımca değiştirilebilir.)
- Teknoloji onayı: Düz HTML + CSS + JavaScript ve sıralama için Supabase uygun mu?
- Roller (oyun iskeleti, avatar/tasarım, metinler, sıralama, test, sunum) son haline getirildi mi?
