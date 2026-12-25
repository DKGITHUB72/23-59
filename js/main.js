// Uygulamanın başlangıç dosyası.
// Giriş → oyun → sonuç → sıralama bağlantısı #14 ile buraya eklenecek.

import durdur from "./games/durdur.js";
import yakala from "./games/yakala.js";

// Biten mini oyun buraya eklenir, ör. { yakala }.
const OYUNLAR = { durdur , yakala };

function ekranGoster(id) {
  for (const ekran of document.querySelectorAll(".ekran")) ekran.hidden = ekran.id !== id;
  return document.getElementById(id);
}

if (new URLSearchParams(location.search).has("deneme")) {
  const { denemeyiAc } = await import("./deneme.js");
  denemeyiAc(OYUNLAR, ekranGoster);
}
