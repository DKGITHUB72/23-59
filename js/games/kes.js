// KES! Işıkları bozan kopuk kabloyu bulup kes. Tek hak var.

const SONUC_MS = 300; // Kesilen kablo bu kadar görünür, sonra sonuç bildirilir.

// Zorluk 2'de kablo sayısı artar ve bozuk kablonun ampulü sönmez; çatlağa bakmak gerekir.
const KABLO_SAYISI = { 1: 3, 2: 5 };

// Bozuk kablonun yeri. Rastgele değildir; sayfayı açan herkes aynı sırayı görür.
const BOZUK_YERLER = { 1: [1, 2, 0], 2: [3, 0, 4, 1, 2] };
const oynanis = { 1: 0, 2: 0 };

export default {
  id: "kes",
  komut: "KES!",
  ipucu: "Kopuk kabloyu kes",
  baslat({ container, difficulty, sureyiDurdur, onWin, onLose }) {
    const yerler = BOZUK_YERLER[difficulty];
    const bozukSira = yerler[oynanis[difficulty] % yerler.length];
    oynanis[difficulty] += 1;

    const kutu = document.createElement("div");
    kutu.className = `kes kes-zorluk-${difficulty}`;
    for (let i = 0; i < KABLO_SAYISI[difficulty]; i += 1) {
      const kablo = document.createElement("button");
      kablo.type = "button";
      kablo.className = "kes-kablo";
      kablo.setAttribute("aria-label", `${i + 1}. kablo`);
      kablo.innerHTML = `
        <span class="kes-tel"></span>
        <span class="kes-kivilcim" aria-hidden="true">⚡</span>
        <span class="kes-makas" aria-hidden="true">✂️</span>
        <span class="kes-ampul" aria-hidden="true">💡</span>`;
      if (i === bozukSira) kablo.classList.add("bozuk");
      kutu.append(kablo);
    }
    container.append(kutu);

    let bitti = false;
    let sonucZamanlayici = null;

    function kes(olay) {
      const kablo = olay.target.closest(".kes-kablo");
      if (bitti || !kablo) return;
      bitti = true;
      sureyiDurdur(); // Sonuç ekrandayken süre işlemesin.

      const kazandi = kablo.classList.contains("bozuk");
      kablo.classList.add("kesildi", kazandi ? "dogru" : "yanlis");
      sonucZamanlayici = setTimeout(kazandi ? onWin : onLose, SONUC_MS);
    }

    // Klavyeden basılan buton pointerdown üretmez, click üretir.
    kutu.addEventListener("pointerdown", kes);
    kutu.addEventListener("click", kes);

    return function cleanup() {
      bitti = true;
      clearTimeout(sonucZamanlayici);
      kutu.removeEventListener("pointerdown", kes);
      kutu.removeEventListener("click", kes);
      kutu.remove();
    };
  },
};
