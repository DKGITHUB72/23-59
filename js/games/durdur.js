// DURDUR! Geri sayım 3'ten 0'a hızla akar ve biri durdurana kadar başa döner.
// Yalnızca butona basmak durdurur; tek hak var.

const BASLANGIC = 3; // Sayaç kaçtan geriye sayıyor.
const SONUC_MS = 300; // Duran sayaç bu kadar görünür, sonra sonuç bildirilir.

// turMs: sayacın 3'ten 0'a inme süresi, yani ibrenin tam turu.
// pencereMs: sıfırdan bu kadar önce veya sonra dokunmak kazandırır (sarı dilim).
const AYARLAR = {
  1: { turMs: 700, pencereMs: 60 },
  2: { turMs: 500, pencereMs: 40 },
};

// Zorluk 2'nin ilk denemesinde dilim çok kısadır. Kaçıran aynı yerde takılmasın diye
// tekrarında normale döner. Zorluk 1 oynanınca, yani yeni turda, sıfırlanır.
const COK_KISA_PENCERE_MS = 25;
let cokKisaGeldi = false;

// Sarı dilimin kadrandaki yeri (derece, 0 = saat 12 yönü). Her oynanışta sıradakine
// geçer. Rastgele değildir; sayfayı açan herkes aynı sırayı görür.
const HEDEF_ACILARI = [60, 200, 310, 120, 260, 0];
let oynanis = 0;

export default {
  id: "durdur",
  komut: "DURDUR!",
  ipucu: "Tam sıfırda dokun",
  baslat({ container, difficulty, timeLimitMs, onWin, onLose }) {
    const { turMs } = AYARLAR[difficulty];
    let { pencereMs } = AYARLAR[difficulty];
    if (difficulty === 1) {
      cokKisaGeldi = false;
    } else if (!cokKisaGeldi) {
      cokKisaGeldi = true;
      pencereMs = COK_KISA_PENCERE_MS;
    }
    const hedefAci = HEDEF_ACILARI[oynanis % HEDEF_ACILARI.length];
    oynanis += 1;

    const kutu = document.createElement("div");
    kutu.className = "durdur";
    kutu.style.setProperty("--hedef-aci", `${hedefAci}deg`);
    kutu.style.setProperty("--tolerans-aci", `${(pencereMs / turMs) * 360}deg`);
    kutu.innerHTML = `
      <div class="durdur-kadran">
        <div class="durdur-ibre"></div>
        <div class="durdur-sayac"></div>
      </div>
      <p class="durdur-sonuc"></p>
      <button type="button" class="durdur-buton">DURDUR</button>`;
    container.append(kutu);

    const ibre = kutu.querySelector(".durdur-ibre");
    const sayac = kutu.querySelector(".durdur-sayac");
    const sonuc = kutu.querySelector(".durdur-sonuc");
    const buton = kutu.querySelector(".durdur-buton");

    const baslangicAni = performance.now();
    let durdu = false;
    let kare = 0;
    let sonucZamanlayici = null;

    // En yakın sıfıra göre fark: önce artı, sonra eksi.
    // İbre dilimin tam karşısından başlar: ilk anda gelen dokunuş kazandırmaz
    // ve dilim nerede olursa olsun oraya varma süresi aynıdır.
    function farkHesapla(an) {
      const gecen = (an - baslangicAni) % turMs;
      return turMs / 2 - gecen;
    }

    function ciz(fark) {
      // Pencere bitene kadar sıfırdan uzaklığı gösterir, sonra 3'e yakın yerden sayar.
      const kalanMs = fark < -pencereMs ? fark + turMs : Math.abs(fark);
      sayac.textContent = ((kalanMs / turMs) * BASLANGIC).toFixed(1).replace(".", ",");
      ibre.style.transform = `rotate(${hedefAci - (fark / turMs) * 360}deg)`;
    }

    function isle() {
      ciz(farkHesapla(performance.now()));
      kare = requestAnimationFrame(isle);
    }

    // timeStamp dokunuşun kendi anıdır; ekran takılsa da oyuncu geç sayılmaz.
    function durdur(olay) {
      if (durdu) return;
      durdu = true;
      cancelAnimationFrame(kare);

      const fark = farkHesapla(olay.timeStamp);
      ciz(fark);

      const kazandi = Math.abs(fark) <= pencereMs;
      sonuc.textContent = kazandi ? "Yakaladın!" : fark > 0 ? "Erken!" : "Geç!";
      kutu.classList.add(kazandi ? "kazandi" : "kaybetti");
      // Son anda gelen dokunuşun bildirimi 5 sn sınırına takılmasın diye bekleme kısalır.
      const kalanSure = timeLimitMs - (performance.now() - baslangicAni) - 50;
      const bekleme = Math.max(0, Math.min(SONUC_MS, kalanSure));
      sonucZamanlayici = setTimeout(kazandi ? onWin : onLose, bekleme);
    }

    // Klavyeden basılan buton pointerdown üretmez, click üretir.
    buton.addEventListener("pointerdown", durdur);
    buton.addEventListener("click", durdur);

    isle();

    return function cleanup() {
      durdu = true;
      cancelAnimationFrame(kare);
      clearTimeout(sonucZamanlayici);
      buton.removeEventListener("pointerdown", durdur);
      buton.removeEventListener("click", durdur);
      kutu.remove();
    };
  },
};
