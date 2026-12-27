// Oyun ekranındaki 2026: komut görünürken laf atar, oyun başlayınca susar.

import { LAFLAR } from "./config.js";

/**
 * Sayfa açılışında bir kez çağrılır.
 * @param {HTMLElement} ekran  #ekran-oyun
 */
export function karakteriKur(ekran) {
  const komut = ekran.querySelector(".komut");
  const balon = ekran.querySelector(".karakter-balon");
  let sira = 0;

  // Motor her geçişte .komut'u açıp kapatır. Onu izlediğimiz için motora
  // dokunmak gerekmez ve laf geçiş süresini hiç uzatmaz.
  new MutationObserver(() => {
    if (!komut.hidden) {
      balon.textContent = LAFLAR[sira % LAFLAR.length];
      sira += 1;
    }
    balon.hidden = komut.hidden;
  }).observe(komut, { attributes: true, attributeFilter: ["hidden"] });
}
