// KAP! Tombalada söylenen sayıyı kartta bulup dokun. Tek hak var.

const SONUC_MS = 300; // Seçilen sayı bu kadar görünür, sonra sonuç bildirilir.

// Kartlar rastgele değildir; her oynanışta sıradaki gelir, herkes aynı sırayı görür.
// Zorluk 2'de daha çok ve birbirine benzeyen sayı vardır.
const KARTLAR = {
  1: [
    { hedef: 27, sayilar: [8, 45, 63, 27, 71, 19] },
    { hedef: 54, sayilar: [54, 12, 80, 36, 7, 68] },
    { hedef: 31, sayilar: [90, 5, 42, 76, 31, 23] },
  ],
  2: [
    { hedef: 69, sayilar: [66, 96, 89, 60, 68, 99, 69, 86, 9] },
    { hedef: 38, sayilar: [83, 33, 88, 36, 30, 80, 39, 38, 8] },
    { hedef: 17, sayilar: [71, 11, 17, 77, 47, 14, 12, 74, 7] },
  ],
};
const oynanis = { 1: 0, 2: 0 };

export default {
  id: "kap",
  komut: "KAP!",
  ipucu: "Söylenen sayıya bas",
  baslat({ container, difficulty, sureyiDurdur, onWin, onLose }) {
    const kartlar = KARTLAR[difficulty];
    const { hedef, sayilar } = kartlar[oynanis[difficulty] % kartlar.length];
    oynanis[difficulty] += 1;

    const kutu = document.createElement("div");
    kutu.className = "kap";
    kutu.innerHTML = `
      <p class="kap-cagri">Tombala! <strong class="kap-hedef"></strong></p>
      <div class="kap-kart"></div>`;
    kutu.querySelector(".kap-hedef").textContent = hedef;
    const kart = kutu.querySelector(".kap-kart");
    for (const sayi of sayilar) {
      const buton = document.createElement("button");
      buton.type = "button";
      buton.className = "kap-sayi";
      buton.textContent = sayi;
      kart.append(buton);
    }
    container.append(kutu);

    let bitti = false;
    let sonucZamanlayici = null;

    function sec(olay) {
      const buton = olay.target.closest(".kap-sayi");
      if (bitti || !buton) return;
      bitti = true;
      sureyiDurdur(); // Sonuç ekrandayken süre işlemesin.

      const kazandi = Number(buton.textContent) === hedef;
      buton.classList.add(kazandi ? "dogru" : "yanlis");
      sonucZamanlayici = setTimeout(kazandi ? onWin : onLose, SONUC_MS);
    }

    // Klavyeden basılan buton pointerdown üretmez, click üretir.
    kart.addEventListener("pointerdown", sec);
    kart.addEventListener("click", sec);

    return function cleanup() {
      bitti = true;
      clearTimeout(sonucZamanlayici);
      kart.removeEventListener("pointerdown", sec);
      kart.removeEventListener("click", sec);
      kutu.remove();
    };
  },
};
