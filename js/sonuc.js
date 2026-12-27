// Kazanma ve kaybetme ekranları.

import { OYUN_SIRASI } from "./config.js";
import { kartiCiz, kartiPaylas, sonucuKopyala } from "./kart.js";

// Oyundaki hızlı dokunuşlar yeni açılan ekrandaki butona basmasın.
const BUTON_BEKLEME_MS = 600;

// "Kopyalandı!" gibi cevaplar butonda bu kadar kalır.
const CEVAP_MS = 1500;

/**
 * Tur bitince çağrılır; doğru ekranı doldurur ve açar.
 * @param {Object} sonuc             motorun verdiği { kazandi, toplamMs, cezaMs, calanCan }
 * @param {Object} oyuncu            { takmaAd, avatar }; sonuç kartında görünür
 * @param {Function} ekranGoster     ekran id'si alır, o ekranı açıp döndürür
 * @param {Function} tekrarOyna      "Tekrar Oyna" ve "Tekrar Dene" için
 * @param {Function} [siralamayiGor] verilmezse "Sıralamayı Gör" gizlenir
 */
export function sonucuGoster({ sonuc, oyuncu, ekranGoster, tekrarOyna, siralamayiGor }) {
  const { kazandi, toplamMs, cezaMs, calanCan } = sonuc;
  const ekran = ekranGoster(kazandi ? "ekran-kazanma" : "ekran-kaybetme");
  ekran.querySelector(".sonuc").hidden = false;

  if (kazandi) {
    const sure = sureYaz(toplamMs);
    const cezaYazisi = cezaMs ? `${cezaMs / 1000} sn ceza dahil` : "Hiç ceza yemedim!";
    const kart = ekran.querySelector(".kart");
    kartiCiz(kart, { ...oyuncu, sure, cezaYazisi });
    cevapliButon(ekran.querySelector(".kart-paylas"), "Kartı Paylaş", () => kartiPaylas(kart));
    cevapliButon(ekran.querySelector(".kart-kopyala"), "Sonucu Kopyala", () => sonucuKopyala(sure));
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

// Dokununca işi yapar ve dönen cevabı kısa süre butonun üstünde gösterir.
function cevapliButon(buton, yazi, is) {
  buton.textContent = yazi;
  butonuBagla(buton, async () => {
    const cevap = await is();
    if (!cevap) return;
    buton.textContent = cevap;
    setTimeout(() => {
      buton.textContent = yazi;
    }, CEVAP_MS);
  });
}

function butonuBagla(buton, tiklaninca) {
  buton.hidden = !tiklaninca;
  buton.onclick = () => tiklaninca(); // Her turda öncekinin yerine geçer, üst üste binmez.
  buton.disabled = true;
  setTimeout(() => {
    buton.disabled = false;
  }, BUTON_BEKLEME_MS);
}
