// KOV! Kapıya tutunan 2026'yı art arda dokunarak dışarı it.
// Süre dolarsa kaybetmeyi motor bildirir.

const SONUC_MS = 300; // Kovulan 2026 bu kadar görünür, sonra kazanma bildirilir.

// dokunus: gereken itme. direnc: saniyede geri kazandığı itme.
const AYARLAR = {
  1: { dokunus: 12, direnc: 0 },
  2: { dokunus: 15, direnc: 1.5 },
};

// İtildikçe sırayla verdiği tepkiler.
const TEPKILER = [
  { yuz: "😎", laf: "Gitmiyorum!" },
  { yuz: "😮", laf: "İtme ya!" },
  { yuz: "😖", laf: "Terliğim kaldı!" },
  { yuz: "😫", laf: "Tamam tamam!" },
];

export default {
  id: "kov",
  komut: "KOV!",
  ipucu: "Art arda hızlı dokun",
  baslat({ container, difficulty, sureyiDurdur, onWin }) {
    const { dokunus, direnc } = AYARLAR[difficulty];

    const kutu = document.createElement("div");
    kutu.className = "kov";
    kutu.innerHTML = `
      <p class="kov-laf"></p>
      <div class="kov-sahne" aria-hidden="true">
        <div class="kov-yer"><div class="yil kov-yil"><span class="yil-yuz"></span><span>2026</span></div></div>
        <span class="kov-kapi">🚪</span>
      </div>
      <div class="kov-cubuk"><div class="kov-cubuk-dolu"></div></div>
      <button type="button" class="kov-buton">İT!</button>`;
    container.append(kutu);

    const laf = kutu.querySelector(".kov-laf");
    const yer = kutu.querySelector(".kov-yer");
    const yil = kutu.querySelector(".kov-yil");
    const yuz = kutu.querySelector(".yil-yuz");
    const dolu = kutu.querySelector(".kov-cubuk-dolu");
    const buton = kutu.querySelector(".kov-buton");

    let itme = 0;
    let vurus = 0;
    let bitti = false;
    let kare = 0;
    let oncekiAn = performance.now();
    let sonucZamanlayici = null;

    function ciz() {
      const oran = Math.min(itme / dokunus, 1);
      dolu.style.transform = `scaleX(${oran})`;
      yer.style.left = `calc((100% - 88px) * ${oran})`;
      const tepki = TEPKILER[Math.min(Math.floor(oran * TEPKILER.length), TEPKILER.length - 1)];
      yuz.textContent = tepki.yuz;
      laf.textContent = tepki.laf;
    }

    function diren(an) {
      const gecen = Math.min(0.05, Math.max(0, (an - oncekiAn) / 1000));
      oncekiAn = an;
      itme = Math.max(0, itme - direnc * gecen);
      ciz();
      kare = requestAnimationFrame(diren);
    }

    function it() {
      if (bitti) return;
      itme += 1;
      vurus += 1;
      yil.style.transform = `rotate(${vurus % 2 ? 14 : -10}deg)`;
      ciz();
      if (itme < dokunus) return;

      bitti = true;
      cancelAnimationFrame(kare);
      sureyiDurdur(); // Sonuç ekrandayken süre işlemesin.
      yuz.textContent = "😵";
      laf.textContent = "Güle güle!";
      kutu.classList.add("kovuldu");
      sonucZamanlayici = setTimeout(onWin, SONUC_MS);
    }

    // Klavyeden basılan buton pointerdown üretmez; detail'i 0 olan click üretir.
    function klavyeyleIt(olay) {
      if (olay.detail === 0) it();
    }

    // Hızlı dokunurken parmak butondan kayabilir, bu yüzden bütün alan sayılır.
    kutu.addEventListener("pointerdown", it);
    buton.addEventListener("click", klavyeyleIt);
    ciz();
    if (direnc > 0) kare = requestAnimationFrame(diren);

    return function cleanup() {
      bitti = true;
      cancelAnimationFrame(kare);
      clearTimeout(sonucZamanlayici);
      kutu.removeEventListener("pointerdown", it);
      buton.removeEventListener("click", klavyeyleIt);
      kutu.remove();
    };
  },
};
