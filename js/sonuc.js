// Kazanma ve kaybetme ekranları.

import { OYUN_SIRASI } from "./config.js";

// Oyundaki hızlı dokunuşlar yeni açılan ekrandaki butona basmasın.
const BUTON_BEKLEME_MS = 600;

/**
 * Tur bitince çağrılır; doğru ekranı doldurur ve açar.
 * @param {Object} sonuc             motorun verdiği { kazandi, toplamMs, cezaMs, calanCan }
 * @param {Function} ekranGoster     ekran id'si alır, o ekranı açıp döndürür
 * @param {Function} tekrarOyna      "Tekrar Oyna" ve "Tekrar Dene" için
 * @param {Function} [siralamayiGor] verilmezse "Sıralamayı Gör" gizlenir
 */
export function sonucuGoster({ sonuc, ekranGoster, tekrarOyna, siralamayiGor }) {
  const { kazandi, toplamMs, cezaMs, calanCan } = sonuc;
  const ekran = ekranGoster(kazandi ? "ekran-kazanma" : "ekran-kaybetme");
  ekran.querySelector(".sonuc").hidden = false;

  if (kazandi) {
    ekran.querySelector(".sonuc-sure").textContent = `${sureYaz(toplamMs)} sn`;
    ekran.querySelector(".sonuc-ceza").textContent = cezaMs
      ? `${cezaMs / 1000} sn ceza dahil`
      : "Hiç ceza yemedin!";
    butonuBagla(ekran.querySelector(".sonuc-siralama"), siralamayiGor);
  } else {
    ekran.querySelector(".sonuc-can").textContent = `Çalan çan: ${calanCan}/${OYUN_SIRASI.length}`;
  }
  butonuBagla(ekran.querySelector(".sonuc-tekrar"), tekrarOyna);
}

/** 42370 → "42,37" */
export function sureYaz(ms) {
  return (ms / 1000).toFixed(2).replace(".", ",");
}

function butonuBagla(buton, tiklaninca) {
  buton.hidden = !tiklaninca;
  buton.onclick = () => tiklaninca(); // Her turda öncekinin yerine geçer, üst üste binmez.
  buton.disabled = true;
  setTimeout(() => {
    buton.disabled = false;
  }, BUTON_BEKLEME_MS);
}
