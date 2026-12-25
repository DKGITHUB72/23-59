// 12 çanlık turu yönetir: süreler, ceza, tekrar deneme ve HUD.
//
// Her mini oyun dosyası şunu dışa verir:
//   export default {
//     id: "yakala",
//     komut: "YAKALA!",
//     ipucu: "Süsleri sepete topla",   // isteğe bağlı
//     baslat({ container, difficulty, timeLimitMs, sureyiDurdur, onWin, onLose }) {
//       ...
//       return function cleanup() { ... };
//     },
//   };
//
// sureyiDurdur isteğe bağlıdır: oyuncu hamlesini bitirdiyse süreyi dondurur, oyun
// sonucu kısaca gösterebilir. Ardından onWin ya da onLose mutlaka çağrılmalıdır.

import {
  CEZA_MS,
  GECIS_MS,
  OYUN_SIRASI,
  SURE_LIMITI_MS,
  TOPLAM_LIMIT_MS,
} from "./config.js";

/**
 * Turu başlatır.
 * @param {HTMLElement} ekran  #ekran-oyun
 * @param {Object} oyunlar     { yakala: oyun, kes: oyun, ... }
 * @param {Function} bitince   ({ kazandi, toplamMs, cezaMs, calanCan }) alır
 * @returns {Function} turu yarıda kesen işlev
 */
export function turuBaslat({ ekran, oyunlar, bitince }) {
  const hud = hudKur(ekran);
  const alan = ekran.querySelector(".oyun-alani");

  let calanCan = 0;
  let oynananMs = 0;
  let cezaMs = 0;
  let deneme = null;
  let gecisZamanlayici = null;

  const toplamMs = () => oynananMs + cezaMs;

  function siradakiniHazirla({ cezaYendi = false } = {}) {
    const { id, zorluk } = OYUN_SIRASI[calanCan];
    const oyun = oyunlar[id];

    hud.canGoster(calanCan);
    hud.sureGoster(SURE_LIMITI_MS, toplamMs());
    hud.komutGoster(oyun, cezaYendi);

    gecisZamanlayici = setTimeout(() => {
      hud.komutGizle();
      denemeyiBaslat(oyun, zorluk);
    }, GECIS_MS);
  }

  function denemeyiBaslat(oyun, zorluk) {
    // Her denemeye yeni kutu verilir; eski oyundan kalan bir şey yenisine karışmaz.
    const container = document.createElement("div");
    container.className = "oyun-kutusu";
    alan.replaceChildren(container);

    const buDeneme = {
      bitti: false,
      baslangic: performance.now(),
      durusAni: null,
      kare: 0,
      cleanup: null,
    };
    deneme = buDeneme;
    buDeneme.kare = requestAnimationFrame(sureyiIsle);

    const cleanup = oyun.baslat({
      container,
      difficulty: zorluk,
      timeLimitMs: SURE_LIMITI_MS,
      sureyiDurdur: () => sureyiDurdur(buDeneme),
      onWin: () => sonuclandir(buDeneme, true),
      onLose: () => sonuclandir(buDeneme, false),
    });

    // Oyun daha baslat() içindeyken sonuç bildirdiyse temizlik burada yapılır.
    if (buDeneme.bitti) temizle(cleanup);
    else buDeneme.cleanup = cleanup;
  }

  // Bu denemede geçen süre; 5 sn'yi ve 90 sn'den kalanı aşamaz.
  function gecenMs() {
    const kalan = Math.min(SURE_LIMITI_MS, TOPLAM_LIMIT_MS - toplamMs());
    const an = deneme.durusAni ?? performance.now();
    return Math.min(an - deneme.baslangic, kalan);
  }

  function sureyiDurdur(buDeneme) {
    if (buDeneme.bitti || buDeneme.durusAni !== null) return;
    buDeneme.durusAni = performance.now();
    cancelAnimationFrame(buDeneme.kare);
  }

  function sureyiIsle() {
    const gecen = gecenMs();
    hud.sureGoster(SURE_LIMITI_MS - gecen, toplamMs() + gecen);

    if (gecen >= SURE_LIMITI_MS || toplamMs() + gecen >= TOPLAM_LIMIT_MS) {
      sonuclandir(deneme, false);
      return;
    }
    deneme.kare = requestAnimationFrame(sureyiIsle);
  }

  function sonuclandir(buDeneme, oyunKazandi) {
    // İkinci bildirim ve eski denemeden geç gelen bildirim yok sayılır.
    if (buDeneme.bitti) return;

    const gecen = gecenMs();
    denemeyiKapat(buDeneme);
    oynananMs += gecen;

    // Ekran donup bildirim 5 sn'den sonra geldiyse kazanma sayılmaz.
    const kazandi = oyunKazandi && gecen < SURE_LIMITI_MS;

    if (toplamMs() >= TOPLAM_LIMIT_MS) return turuBitir(false);

    if (!kazandi) {
      cezaMs += CEZA_MS;
      if (toplamMs() >= TOPLAM_LIMIT_MS) return turuBitir(false);
      return siradakiniHazirla({ cezaYendi: true });
    }

    calanCan += 1;
    if (calanCan === OYUN_SIRASI.length) return turuBitir(true);
    siradakiniHazirla();
  }

  function denemeyiKapat(buDeneme) {
    buDeneme.bitti = true;
    cancelAnimationFrame(buDeneme.kare);
    temizle(buDeneme.cleanup);
  }

  function turuBitir(kazandi) {
    hud.canGoster(calanCan);
    hud.sureGoster(0, toplamMs());
    alan.replaceChildren();
    bitince({
      kazandi,
      toplamMs: Math.min(Math.round(toplamMs()), TOPLAM_LIMIT_MS),
      cezaMs,
      calanCan,
    });
  }

  function turuKes() {
    clearTimeout(gecisZamanlayici);
    if (deneme && !deneme.bitti) denemeyiKapat(deneme);
    alan.replaceChildren();
  }

  siradakiniHazirla();
  return turuKes;
}

// Bir oyunun temizliği hata verirse tur yine de devam eder.
function temizle(cleanup) {
  try {
    cleanup?.();
  } catch (hata) {
    console.error("Mini oyun temizlenemedi:", hata);
  }
}

function hudKur(ekran) {
  const bul = (secici) => ekran.querySelector(secici);
  const canYazi = bul(".hud-can-yazi");
  const canlar = bul(".hud-canlar");
  const toplam = bul(".hud-toplam");
  const cubuk = bul(".hud-cubuk-dolu");
  const komut = bul(".komut");
  const komutKelime = bul(".komut-kelime");
  const komutIpucu = bul(".komut-ipucu");
  const ceza = bul(".komut-ceza");

  canlar.replaceChildren(...OYUN_SIRASI.map(() => document.createElement("span")));

  return {
    canGoster(calan) {
      const adet = OYUN_SIRASI.length;
      canYazi.textContent = `${Math.min(calan + 1, adet)}/${adet}`;
      [...canlar.children].forEach((can, i) => {
        can.className = i < calan ? "caldi" : i === calan ? "simdi" : "";
      });
    },
    sureGoster(kalanMs, toplamSureMs) {
      cubuk.style.transform = `scaleX(${kalanMs / SURE_LIMITI_MS})`;
      cubuk.classList.toggle("az-kaldi", kalanMs <= 1500);
      const saniye = Math.min(toplamSureMs, TOPLAM_LIMIT_MS) / 1000;
      toplam.textContent = saniye.toFixed(1).replace(".", ",");
    },
    komutGoster(oyun, cezaYendi) {
      komutKelime.textContent = oyun.komut;
      komutIpucu.textContent = oyun.ipucu ?? "";
      ceza.textContent = `+${CEZA_MS / 1000} sn`;
      ceza.hidden = !cezaYendi;
      komut.hidden = false;
    },
    komutGizle() {
      komut.hidden = true;
    },
  };
}
