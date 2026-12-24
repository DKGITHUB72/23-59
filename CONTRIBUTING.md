# Katkı ve Çalışma Rehberi (Acemiler İçin)

Bu rehber, 3 günlük hackathon boyunca **birbirinizin işini bozmadan**, çakışma (merge conflict) yaşamadan ve hızlı ilerlemek için hazırlanmıştır.

---

## 1. Altın Kural: `main` ve `test` Branch Yapısı

- **`main` (Canlı / Production):** Yalnızca Vercel canlı yayını içindir. Doğrudan push ve görev PR'ı açılmaz; yalnızca `test` üzerinde doğrulanmış sürümler `test → main` PR'ı ile alınır.
- **`test` (Geliştirme / Entegrasyon):** Tüm görev branch'leri (`gorev/no-kisa-ad`) `test` branch'inden açılır ve Pull Request'ler **`test` branch'ine** gönderilir.
- Branch adlandırma formatı: `gorev/ISSUE-NO-kisa-aciklama`
  - Örnek: `gorev/5-yakala-oyunu`
  - Örnek: `gorev/4-giris-avatar-ekrani`

---

## 2. Kanban Kartı Yaşam Döngüsü

1. **Todo:** Henüz başlanmamış görevler. Önce `oncelik:p0-kritik` etiketli kartları seçin.
2. **In Progress:** Üzerinde çalıştığınız kartı buraya çekin ve kendinize atayın (Assign). Aynı anda tek bir kartla çalışın.
3. **Review / Test:** İşiniz bitince GitHub'da **`test` branch'ine** Pull Request (PR) açın, kartı buraya çekin ve takım arkadaşınızdan / mentörden gözden geçirmesini ve yerel testini isteyin.
4. **Blocked (Mentör):** Bir yerde takıldıysanız kartı buraya çekin (aşağıdaki 20 dakika kuralına bakın).
5. **Done:** PR `test` branch'ine birleştirilip doğrulandıktan (ve canlıya alınacak sürüm `test → main` PR'ı ile geçtikten) sonra kart kapanır.

> **Kural:** Mümkünse her PR'ı açan kişi dışında **1 takım arkadaşı** telefonda veya tarayıcıda hızlıca test edip onaylasın.

---

## 3. Çakışma (Merge Conflict) Önleme Kuralları

- **Her mini oyun kendi dosyasında yaşar.** `YAKALA!` üzerinde çalışan kişi sadece kendi oyun dosyasına dokunur.
- `index.html`, `styles/main.css`, `js/engine.js` ve `js/config.js` gibi **ortak dosyalara** değişiklik yapmadan önce takım sohbetine tek satır yazın (ör. *"Ortak config dosyasına KOV oyununu ekliyorum, 5 dk sürüyor"*).
- Güne başlamadan ve yeni bir branch açmadan önce mutlaka güncel `test` sürümünü bilgisayarınıza çekin.
- Küçük ve sık PR açın. Bir oyun biter bitmez PR açın; 4 oyunu tek bir PR'da biriktirmeyin.

---

## 4. "20 Dakika Takılırsan Dur!" Kuralı

Hackathonlarda en büyük zaman kaybı aynı hataya 2 saat bakmaktır.

1. Bir hata veya belirsizlikte **20 dakika** geçtiyse durun.
2. Kanban kartını **`Blocked (Mentör)`** sütununa taşıyın.
3. Issue'ya **`blocked-mentor`** etiketini ekleyin.
4. Issue yorumuna şu 3 bilgiyi yazın:
   - Ne yapmaya çalışıyordum?
   - Ne oldu / hangi hatayı gördüm? (Varsa ekran görüntüsü)
   - Neleri denedim?
5. Mentör kod yazmaz; ancak problemi küçültmenize, doğru kaynağı bulmanıza ve sıradaki en hızlı yolu seçmenize yardımcı olur.

---

## 5. Temel Git Komutları Sözlüğü

| Ne yapmak istiyorsun? | Kullanacağın komut |
| --- | --- |
| Projeyi ilk kez bilgisayarına indirmek | `git clone https://github.com/DKGITHUB72/23-59.git` |
| Hangi branch'te ve ne durumda olduğunu görmek | `git status` |
| `test` branch'e geçip en güncel hali çekmek | `git checkout test` ardından `git pull origin test` |
| Yeni görev branch'i açıp ona geçmek | `git checkout -b gorev/5-yakala-oyunu` |
| Yaptığın değişiklikleri kaydetmeye hazırlamak | `git add .` |
| Değişiklikleri açıklayıcı mesajla kaydetmek | `git commit -m "feat: yakala mini oyunu eklendi"` |
| Branch'ini GitHub'a göndermek | `git push -u origin gorev/5-yakala-oyunu` |
| Sonraki push'lar (aynı branch içindeyken) | `git push` |

### Commit Mesajı Örnekleri

- `feat:` yeni özellik eklendiğinde (ör. `feat: durdur mini oyunu eklendi`)
- `fix:` hata düzeltildiğinde (ör. `fix: mobilde dokunma alani buyutuldu`)
- `style:` sadece görünüm/renk düzenlendiğinde (ör. `style: kursu ekrani duzenlendi`)
- `docs:` dokümantasyon güncellendiğinde (ör. `docs: test sonuclari eklendi`)

---

## 6. Yerel Çalıştırma Notu

Bu proje düz HTML, CSS ve JavaScript (ES Modules) ile geliştirilecektir. Bazı tarayıcılar modül dosyalarını doğrudan çift tıklayarak (`file://`) açtığınızda güvenlik gereği engelleyebilir.

- **Önerilen yöntem:** VS Code kullanıyorsanız **Live Server** eklentisi ile `index.html` dosyasını açın.
- Alternatif olarak yerel bir statik sunucu aracı kullanabilirsiniz.

---

## 7. Günlük Kısa Eşitleme (Stand-up — 5 Dakika)

Her gün öğlen ve akşam 5 dakikalık kısa görüşmede herkes 3 soruya yanıt verir:
1. Bugün hangi kartı bitirdim?
2. Şimdi hangi karta geçiyorum?
3. Beni yavaşlatan veya bloklayan bir şey var mı?
