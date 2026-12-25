// Uygulamanın başlangıç dosyası: giriş → oyun → sonuç → tekrar oyna.
// Sıralama ekranı #11 ile buraya bağlanacak.

import { denemeyiAc, eksikleriTamamla } from "./deneme.js";
import { turuBaslat } from "./engine.js";
import { girisiKur } from "./giris.js";
import { karakteriKur } from "./karakter.js";
import { sonucuGoster } from "./sonuc.js";

import durdur from "./games/durdur.js";

// Biten mini oyun buraya eklenir, ör. { yakala }.
const OYUNLAR = { durdur };

// { takmaAd, avatar }; #11 sıralamaya kaydederken kullanacak.
let oyuncu = null;

function ekranGoster(id) {
  for (const ekran of document.querySelectorAll(".ekran")) ekran.hidden = ekran.id !== id;
  return document.getElementById(id);
}

// Motor her çağrıda çan, süre ve cezayı sıfırdan başlatır; "Tekrar Oyna" da buraya gelir.
function turuOyna() {
  turuBaslat({
    ekran: ekranGoster("ekran-oyun"),
    oyunlar: eksikleriTamamla(OYUNLAR),
    // #11 gelince siralamayiGor da verilecek; o zamana kadar butonu gizli kalır.
    bitince: (sonuc) => sonucuGoster({ sonuc, ekranGoster, tekrarOyna: turuOyna }),
  });
}

karakteriKur(document.getElementById("ekran-oyun"));

if (new URLSearchParams(location.search).has("deneme")) {
  denemeyiAc(OYUNLAR, ekranGoster);
} else {
  girisiKur({
    ekran: document.getElementById("ekran-giris"),
    baslayinca(bilgi) {
      oyuncu = bilgi;
      turuOyna();
    },
  });
}
