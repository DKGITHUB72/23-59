// KES! Işıkları bozan kopuk kabloyu bulup kes; üç kez. Yanlış kablo kaybettirir.

const SONUC_MS = 300; // Son kesik bu kadar görünür, sonra sonuç bildirilir.
const ARA_MS = 180; // Doğru kesikten sonra yeni kablolar bu kadar sonra gelir.

// Zorluk 2'de kablo ve sahte sayısı artar, kopukluk da küçülür.
const KABLO_SAYISI = { 1: 4, 2: 5 };

// Her satır bir oynanış, içindeki her eleman bir kesik. Rastgele değildir; herkes aynı
// sırayı görür. sahte: kopuk olmayan ama başka simgeyle yanıp sönen kablolar.
const KESIKLER = {
  1: [
    [{ bozuk: 1, sahte: [3] }, { bozuk: 3, sahte: [0] }, { bozuk: 0, sahte: [2] }],
    [{ bozuk: 2, sahte: [0] }, { bozuk: 0, sahte: [1] }, { bozuk: 3, sahte: [2] }],
    [{ bozuk: 3, sahte: [1] }, { bozuk: 1, sahte: [2] }, { bozuk: 2, sahte: [0] }],
  ],
  2: [
    [{ bozuk: 3, sahte: [0, 2] }, { bozuk: 1, sahte: [4, 0] }, { bozuk: 4, sahte: [1, 3] }],
    [{ bozuk: 0, sahte: [3, 1] }, { bozuk: 4, sahte: [2, 0] }, { bozuk: 2, sahte: [1, 4] }],
    [{ bozuk: 2, sahte: [4, 3] }, { bozuk: 0, sahte: [1, 2] }, { bozuk: 3, sahte: [0, 4] }],
  ],
};
const oynanis = { 1: 0, 2: 0 };

export default {
  id: "kes",
  komut: "KES!",
  ipucu: "3 kopuk kabloyu kes",
  baslat({ container, difficulty, sureyiDurdur, onWin, onLose }) {
    const kesikler = KESIKLER[difficulty][oynanis[difficulty] % KESIKLER[difficulty].length];
    oynanis[difficulty] += 1;

    const kutu = document.createElement("div");
    kutu.className = `kes kes-zorluk-${difficulty}`;
    kutu.innerHTML = `<p class="kes-adet"></p><div class="kes-kablolar"></div>`;
    const adet = kutu.querySelector(".kes-adet");
    const kablolar = kutu.querySelector(".kes-kablolar");
    container.append(kutu);

    let kesilen = 0;
    let bekle = false;
    let zamanlayici = null;

    function kablolariCiz() {
      const { bozuk, sahte } = kesikler[kesilen];
      kablolar.replaceChildren();
      for (let i = 0; i < KABLO_SAYISI[difficulty]; i += 1) {
        const kablo = document.createElement("button");
        kablo.type = "button";
        kablo.className = "kes-kablo";
        kablo.setAttribute("aria-label", `${i + 1}. kablo`);
        kablo.innerHTML = `
          <span class="kes-tel"></span>
          <span class="kes-isaret" aria-hidden="true">${i === bozuk ? "⚡" : "✨"}</span>
          <span class="kes-makas" aria-hidden="true">✂️</span>
          <span class="kes-ampul" aria-hidden="true">💡</span>`;
        kablo.classList.toggle("bozuk", i === bozuk);
        kablo.classList.toggle("sahte", sahte.includes(i));
        kablolar.append(kablo);
      }
      adet.textContent = `Kopuk kablo ${kesilen + 1}/${kesikler.length}`;
      bekle = false;
    }

    function kes(olay) {
      const kablo = olay.target.closest(".kes-kablo");
      if (bekle || !kablo) return;
      bekle = true;

      const dogru = kablo.classList.contains("bozuk");
      kablo.classList.add("kesildi", dogru ? "dogru" : "yanlis");
      if (dogru) kesilen += 1;
      if (dogru && kesilen < kesikler.length) {
        zamanlayici = setTimeout(kablolariCiz, ARA_MS);
        return;
      }

      sureyiDurdur(); // Sonuç ekrandayken süre işlemesin.
      zamanlayici = setTimeout(dogru ? onWin : onLose, SONUC_MS);
    }

    // Klavyeden basılan buton pointerdown üretmez; detail'i 0 olan click üretir.
    function klavyeyleKes(olay) {
      if (olay.detail === 0) kes(olay);
    }

    kablolariCiz();
    kablolar.addEventListener("pointerdown", kes);
    kablolar.addEventListener("click", klavyeyleKes);

    return function cleanup() {
      bekle = true;
      clearTimeout(zamanlayici);
      kablolar.removeEventListener("pointerdown", kes);
      kablolar.removeEventListener("click", klavyeyleKes);
      kutu.remove();
    };
  },
};
