// KAÇ! Teyzenin uzattığı dördüncü tabaktan kaç. Süre dolmadan az önce kazanılır.

const SONUC_MS = 300; // Sonuç bu kadar görünür, sonra bildirilir.
const PAY_MS = 300; // Motor 5. saniyede kaybettirir; kazanma ondan bu kadar önce gelir.

// aralikMs: iki tabak arası. dususMs: tabağın yukarıdan aşağı inme süresi.
const AYARLAR = {
  1: { aralikMs: 750, dususMs: 1500 },
  2: { aralikMs: 520, dususMs: 1150 },
};

// Tabakların düştüğü yerler (alan genişliğinin oranı). Herkes aynı sırayı görür.
// null: tabak oyuncunun o anki yerine düşer, bu yüzden sabit durmak kazandırmaz.
const YERLER = [null, 0.2, null, 0.8, null, 0.5];

const KENAR = 32; // Emojiler 56px; ortaları kenara bundan fazla yaklaşmaz.
const TEMAS_X = 38;
const TEMAS_Y = 34;

export default {
  id: "kac",
  komut: "KAÇ!",
  ipucu: "Kaydır, tabaklardan kaç",
  baslat({ container, difficulty, timeLimitMs, sureyiDurdur, onWin, onLose }) {
    const { aralikMs, dususMs } = AYARLAR[difficulty];

    const kutu = document.createElement("div");
    kutu.className = "kac";
    kutu.innerHTML = `
      <p class="kac-laf">👵 Bir tabak daha ye!</p>
      <div class="kac-nesne kac-oyuncu">😋</div>`;
    container.append(kutu);

    const laf = kutu.querySelector(".kac-laf");
    const oyuncu = kutu.querySelector(".kac-oyuncu");
    const genislik = kutu.clientWidth;
    const yukseklik = kutu.clientHeight;
    const oyuncuY = yukseklik - 40;
    const baslangic = performance.now();

    let oyuncuX = genislik / 2;
    let tabaklar = [];
    let atilan = 0;
    let bitti = false;
    let kare = 0;
    let sonucZamanlayici = null;

    const sinirla = (x) => Math.max(KENAR, Math.min(genislik - KENAR, x));
    const yerlestir = (oge, x, y) => {
      oge.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%)`;
    };

    function tasi(olay) {
      if (bitti) return;
      oyuncuX = sinirla(olay.clientX - kutu.getBoundingClientRect().left);
      yerlestir(oyuncu, oyuncuX, oyuncuY);
    }

    function tabakAt(an) {
      const yer = YERLER[atilan % YERLER.length];
      const oge = document.createElement("div");
      oge.className = "kac-nesne";
      oge.textContent = "🍛";
      kutu.append(oge);
      tabaklar.push({ oge, x: yer === null ? oyuncuX : sinirla(genislik * yer), an });
      atilan += 1;
    }

    function bitir(kazandi) {
      bitti = true;
      sureyiDurdur(); // Sonuç ekrandayken süre işlemesin.
      oyuncu.textContent = kazandi ? "😎" : "🤢";
      laf.textContent = kazandi ? "Kurtuldun!" : "Tabak yakaladı!";
      kutu.classList.add(kazandi ? "kazandi" : "kaybetti");
      sonucZamanlayici = setTimeout(kazandi ? onWin : onLose, SONUC_MS);
    }

    function dongu() {
      const gecen = performance.now() - baslangic;
      if (gecen >= atilan * aralikMs) tabakAt(gecen);

      let degdi = false;
      tabaklar = tabaklar.filter(({ oge, x, an }) => {
        const y = ((gecen - an) / dususMs) * (yukseklik + 30);
        yerlestir(oge, x, y);
        if (Math.abs(x - oyuncuX) < TEMAS_X && Math.abs(y - oyuncuY) < TEMAS_Y) degdi = true;
        if (y <= yukseklik + 30) return true;
        oge.remove();
        return false;
      });

      if (degdi) return bitir(false);
      if (gecen >= timeLimitMs - PAY_MS) return bitir(true);
      kare = requestAnimationFrame(dongu);
    }

    container.addEventListener("pointerdown", tasi);
    container.addEventListener("pointermove", tasi);
    yerlestir(oyuncu, oyuncuX, oyuncuY);
    kare = requestAnimationFrame(dongu);

    return function cleanup() {
      bitti = true;
      cancelAnimationFrame(kare);
      clearTimeout(sonucZamanlayici);
      container.removeEventListener("pointerdown", tasi);
      container.removeEventListener("pointermove", tasi);
      kutu.remove();
    };
  },
};
