// KAP! Tombalada art arda söylenen sayıları kartta bulup dokun. Yanlış sayı kaybettirir.

const SONUC_MS = 300; // Son seçilen sayı bu kadar görünür, sonra sonuç bildirilir.

// Kartlar rastgele değildir; her oynanışta sıradaki gelir, herkes aynı sırayı görür.
// Sayılar bilerek birbirine benzer. Zorluk 2'de hem sayı hem hedef daha çoktur.
const KARTLAR = {
  1: [
    { hedefler: [27, 12, 71], sayilar: [72, 21, 27, 77, 71, 12] },
    { hedefler: [54, 40, 45], sayilar: [45, 50, 44, 55, 40, 54] },
    { hedefler: [31, 18, 38], sayilar: [13, 38, 33, 18, 81, 31] },
  ],
  2: [
    { hedefler: [69, 86, 60, 88], sayilar: [68, 86, 89, 60, 66, 80, 88, 69, 90] },
    { hedefler: [38, 83, 36, 80], sayilar: [83, 33, 88, 36, 30, 80, 39, 38, 63] },
    { hedefler: [17, 74, 41, 11], sayilar: [71, 11, 47, 77, 17, 14, 41, 74, 12] },
  ],
};
const oynanis = { 1: 0, 2: 0 };

export default {
  id: "kap",
  komut: "KAP!",
  ipucu: "Söylenen sayılara bas",
  baslat({ container, difficulty, sureyiDurdur, onWin, onLose }) {
    const kartlar = KARTLAR[difficulty];
    const { hedefler, sayilar } = kartlar[oynanis[difficulty] % kartlar.length];
    oynanis[difficulty] += 1;

    const kutu = document.createElement("div");
    kutu.className = "kap";
    kutu.innerHTML = `
      <p class="kap-cagri"><span class="kap-adet"></span> <strong class="kap-hedef"></strong></p>
      <div class="kap-kart"></div>`;
    const adet = kutu.querySelector(".kap-adet");
    const hedefYazi = kutu.querySelector(".kap-hedef");
    const kart = kutu.querySelector(".kap-kart");
    for (const sayi of sayilar) {
      const buton = document.createElement("button");
      buton.type = "button";
      buton.className = "kap-sayi";
      buton.textContent = sayi;
      kart.append(buton);
    }
    container.append(kutu);

    let bulunan = 0;
    let bitti = false;
    let sonucZamanlayici = null;

    function hedefiGoster() {
      adet.textContent = `Tombala ${bulunan + 1}/${hedefler.length}`;
      hedefYazi.textContent = hedefler[bulunan];
    }

    function sec(olay) {
      const buton = olay.target.closest(".kap-sayi");
      // Bulunan sayıya yanlışlıkla ikinci kez dokunmak kaybettirmez.
      if (bitti || !buton || buton.classList.contains("dogru")) return;

      const dogru = Number(buton.textContent) === hedefler[bulunan];
      buton.classList.add(dogru ? "dogru" : "yanlis");
      if (dogru) bulunan += 1;
      if (dogru && bulunan < hedefler.length) return hedefiGoster();

      bitti = true;
      sureyiDurdur(); // Sonuç ekrandayken süre işlemesin.
      sonucZamanlayici = setTimeout(dogru ? onWin : onLose, SONUC_MS);
    }

    // Klavyeden basılan buton pointerdown üretmez; detail'i 0 olan click üretir.
    function klavyeyleSec(olay) {
      if (olay.detail === 0) sec(olay);
    }

    hedefiGoster();
    kart.addEventListener("pointerdown", sec);
    kart.addEventListener("click", klavyeyleSec);

    return function cleanup() {
      bitti = true;
      clearTimeout(sonucZamanlayici);
      kart.removeEventListener("pointerdown", sec);
      kart.removeEventListener("click", klavyeyleSec);
      kutu.remove();
    };
  },
};
